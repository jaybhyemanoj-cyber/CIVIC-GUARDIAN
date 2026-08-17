import os
import datetime
import random
from typing import List, Optional
from fastapi import FastAPI, Depends, HTTPException, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

from database import Base, engine, get_db
from models import Report, Department, Worker, Notification
from schemas import (
    ReportCreate, ReportResponse, AIAnalysisRequest, AIAnalysisResponse,
    RiskBreakdownResponse, AssignWorkerRequest, VerifyRepairRequest,
    VerificationResponse, NMCTicketResponse, CivicPulseResponse
)
from ai_service import AIService
from risk_engine import RiskEngine
from routing_service import RoutingService
from duplicate_service import DuplicateService
from assignment_service import AssignmentService
from verification_service import VerificationService
from nmc_mock_service import NMCMockService
from intelligence_service import IntelligenceService
from seed_data import seed_database

# Create tables
Base.metadata.create_all(bind=engine)

# Auto seed on startup
db_session = next(get_db())
try:
    seed_database(db_session)
finally:
    db_session.close()

app = FastAPI(
    title="Civic Guardian API",
    description="AI-powered civic issue reporting and resolution platform for Nagpur",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Upload directory
UPLOAD_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

@app.get("/")
def read_root():
    return {
        "status": "online",
        "app": "Civic Guardian API",
        "version": "1.0.0",
        "tagline": "See it. Snap it. Fix it."
    }

# 1. GET ALL REPORTS
@app.get("/api/reports", response_model=List[ReportResponse])
def get_reports(
    status: Optional[str] = None,
    category: Optional[str] = None,
    priority: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Report)
    if status and status.upper() != "ALL":
        query = query.filter(Report.status == status.upper())
    if category and category.lower() != "all":
        query = query.filter(Report.category == category.lower())
    if priority and priority.upper() != "ALL":
        query = query.filter(Report.priority == priority.upper())
    
    return query.order_by(Report.created_at.desc()).all()

# 2. GET SINGLE REPORT BY ID
@app.get("/api/reports/{report_id}", response_model=ReportResponse)
def get_report(report_id: str, db: Session = Depends(get_db)):
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    return report

# 3. ANALYZE IMAGE (AI SERVICE)
@app.post("/api/reports/analyze", response_model=AIAnalysisResponse)
def analyze_report_image(payload: AIAnalysisRequest):
    result = AIService.analyze_image(payload.image_data)
    return result

# 4. CHECK DUPLICATES & CALC RISK (PRE-CREATE ASSESSMENT)
@app.post("/api/reports/assess")
def assess_report_draft(
    category: str,
    location_name: str,
    latitude: float,
    longitude: float,
    db: Session = Depends(get_db)
):
    all_reports = db.query(Report).all()
    dup_result = DuplicateService.check_duplicates(category, latitude, longitude, all_reports)
    
    risk_result = RiskEngine.calculate_risk(
        severity="high" if category in ["pothole", "waterlogging", "water_leakage"] else "medium",
        location_name=location_name,
        duplicate_count=dup_result["duplicate_count"],
        is_arterial_road=True,
        age_days=0
    )
    
    dept_result = RoutingService.recommend_department(category)
    
    return {
        "duplicate_assessment": dup_result,
        "risk_assessment": risk_result,
        "department_assessment": dept_result
    }

# 5. CREATE NEW REPORT
@app.post("/api/reports", response_model=ReportResponse)
def create_report(payload: ReportCreate, db: Session = Depends(get_db)):
    # Generate ID CG-XXXXX
    random_num = random.randint(10246, 99999)
    report_id = f"CG-{random_num}"
    
    # Run AI analysis hint
    ai_res = AIService.analyze_image(payload.before_image, user_hint_category=payload.category)
    
    # Check duplicates
    all_reports = db.query(Report).all()
    dup_res = DuplicateService.check_duplicates(payload.category, payload.latitude, payload.longitude, all_reports)
    
    # Calculate Risk
    risk_res = RiskEngine.calculate_risk(
        severity=ai_res["severity"],
        location_name=payload.location_name or "Nagpur",
        duplicate_count=dup_res["duplicate_count"],
        is_arterial_road=True
    )
    
    # Route Department
    dept_res = RoutingService.recommend_department(payload.category)
    
    # Mock NMC ticket
    nmc_res = NMCMockService.create_mock_complaint(report_id, payload.category, dept_res["department"])
    
    new_report = Report(
        id=report_id,
        category=payload.category,
        title=payload.title or ai_res["title"],
        description=payload.description or ai_res["explanation"],
        before_image=payload.before_image,
        latitude=payload.latitude,
        longitude=payload.longitude,
        location_name=payload.location_name or "Medical Square, Nagpur",
        ward="Ward 16",
        confidence=ai_res["confidence"],
        risk_score=risk_res["score"],
        priority=risk_res["priority"],
        department=dept_res["department"],
        status="REPORTED",
        nmc_ticket_id=nmc_res["nmc_ticket_id"],
        duplicate_count=dup_res["duplicate_count"]
    )
    
    db.add(new_report)
    db.commit()
    db.refresh(new_report)
    return new_report

# 6. ASSIGN WORKER TO REPORT
@app.post("/api/reports/{report_id}/assign", response_model=ReportResponse)
def assign_worker(report_id: str, payload: AssignWorkerRequest, db: Session = Depends(get_db)):
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    report.assigned_worker = payload.worker_id
    report.status = "ASSIGNED"
    db.commit()
    db.refresh(report)
    return report

# 7. START WORK ON REPORT
@app.post("/api/reports/{report_id}/start", response_model=ReportResponse)
def start_work(report_id: str, db: Session = Depends(get_db)):
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    report.status = "IN_PROGRESS"
    db.commit()
    db.refresh(report)
    return report

# 8. VERIFY REPAIR & RESOLVE
@app.post("/api/reports/{report_id}/verify", response_model=ReportResponse)
def verify_repair(report_id: str, payload: VerifyRepairRequest, db: Session = Depends(get_db)):
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    ver_res = VerificationService.verify_repair(report.before_image, payload.after_image, report.category)
    
    report.after_image = payload.after_image
    report.verification_score = ver_res["ai_confidence_score"]
    report.location_match_score = ver_res["location_match_score"]
    report.status = "RESOLVED"
    
    db.commit()
    db.refresh(report)
    return report

# 9. GET OFFICER DASHBOARD STATS & WORKER RECOMMENDATIONS
@app.get("/api/dashboard")
def get_dashboard(db: Session = Depends(get_db)):
    reports = db.query(Report).all()
    
    critical_count = sum(1 for r in reports if r.priority == "CRITICAL" and r.status != "RESOLVED")
    high_count = sum(1 for r in reports if r.priority == "HIGH" and r.status != "RESOLVED")
    medium_count = sum(1 for r in reports if r.priority == "MEDIUM" and r.status != "RESOLVED")
    resolved_count = sum(1 for r in reports if r.status == "RESOLVED")
    
    # Priority Queue: non-resolved sorted by risk_score desc
    priority_queue = [r for r in reports if r.status != "RESOLVED"]
    priority_queue.sort(key=lambda r: r.risk_score, reverse=True)
    
    assignments_meta = AssignmentService.get_recommended_teams("Road/Public Works")
    
    return {
        "stats": {
            "critical": critical_count,
            "high": high_count,
            "medium": medium_count,
            "resolved": resolved_count + 892 # Including total historic resolved count
        },
        "priority_queue": priority_queue,
        "assignment_suggestions": assignments_meta
    }

# 10. CIVIC PULSE ANALYTICS
@app.get("/api/civic-pulse", response_model=CivicPulseResponse)
def get_civic_pulse(db: Session = Depends(get_db)):
    reports = db.query(Report).all()
    total = len(reports) + 12000
    
    return {
        "city_health_score": 85,
        "total_reported": total,
        "resolution_rate": 94.2,
        "avg_response_hours": 4.2,
        "category_health": {
            "Roads": 82,
            "Cleanliness": 91,
            "Lighting": 88,
            "Water": 79
        },
        "weekly_trend": [
            {"day": "Mon", "reported": 42, "resolved": 38},
            {"day": "Tue", "reported": 35, "resolved": 40},
            {"day": "Wed", "reported": 50, "resolved": 48},
            {"day": "Thu", "reported": 28, "resolved": 34},
            {"day": "Fri", "reported": 39, "resolved": 42},
            {"day": "Sat", "reported": 22, "resolved": 25},
            {"day": "Sun", "reported": 18, "resolved": 20}
        ]
    }

# 11. MOCK NMC COMPLAINT REGISTRATION ENDPOINT
@app.post("/api/mock-nmc/complaints")
def mock_nmc_register(payload: dict):
    rep_id = payload.get("report_id", "CG-10245")
    cat = payload.get("category", "pothole")
    dept = payload.get("department", "Road/Public Works")
    return NMCMockService.create_mock_complaint(rep_id, cat, dept)

@app.get("/api/mock-nmc/complaints/{ticket_id}")
def mock_nmc_status(ticket_id: str):
    return {
        "nmc_ticket_id": ticket_id,
        "status": "REGISTERED",
        "department": "Road/Public Works",
        "last_sync": datetime.datetime.utcnow().isoformat() + "Z",
        "integration_label": "PROTOTYPE / SIMULATED NMC INTEGRATION"
    }

# ==================================================
# 🧠 CIVIC INTELLIGENCE ENDPOINTS
# ==================================================

@app.get("/api/intelligence/summary")
def get_intelligence_summary(db: Session = Depends(get_db)):
    return IntelligenceService.get_summary(db)

@app.get("/api/intelligence/hotspots")
def get_intelligence_hotspots(radius_meters: float = 500.0, db: Session = Depends(get_db)):
    return IntelligenceService.get_hotspots(db, radius_meters=radius_meters)

@app.get("/api/intelligence/recurring")
def get_intelligence_recurring(db: Session = Depends(get_db)):
    return IntelligenceService.get_recurring_issues(db)

@app.get("/api/intelligence/trends")
def get_intelligence_trends(timeframe: str = "30d", category: str = "all"):
    return IntelligenceService.get_historical_trends(timeframe=timeframe, category=category)

@app.get("/api/intelligence/drainage")
def get_intelligence_drainage():
    return IntelligenceService.get_drainage_intelligence()

@app.get("/api/intelligence/future-risk")
def get_intelligence_future_risk(year: int = 2061):
    return IntelligenceService.get_future_risk(year=year)

@app.post("/api/intelligence/simulate")
def simulate_intervention(payload: dict):
    drainage_pct = float(payload.get("drainage_improvement_pct", 50.0))
    maintenance_pct = float(payload.get("preventive_maintenance_pct", 50.0))
    cleaning_pct = float(payload.get("drain_cleaning_pct", 50.0))
    monitoring_pct = float(payload.get("sensor_monitoring_pct", 50.0))
    return IntelligenceService.simulate_intervention(drainage_pct, maintenance_pct, cleaning_pct, monitoring_pct)

@app.get("/api/intelligence/recommendations")
def get_intelligence_recommendations():
    return IntelligenceService.get_recommendations()
