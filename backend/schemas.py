from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime

class ReportCreate(BaseModel):
    category: str
    title: Optional[str] = None
    description: Optional[str] = None
    before_image: str
    latitude: float
    longitude: float
    location_name: Optional[str] = "Nagpur"

class ReportResponse(BaseModel):
    id: str
    category: str
    title: str
    description: Optional[str] = None
    before_image: str
    after_image: Optional[str] = None
    latitude: float
    longitude: float
    location_name: str
    ward: str
    confidence: float
    risk_score: int
    priority: str
    department: str
    status: str
    assigned_worker: Optional[str] = None
    nmc_ticket_id: Optional[str] = None
    verification_score: Optional[float] = None
    location_match_score: Optional[float] = None
    duplicate_count: int
    created_at: datetime

    class Config:
        from_attributes = True

class AIAnalysisRequest(BaseModel):
    image_data: str # Base64 or Image URL
    latitude: Optional[float] = None
    longitude: Optional[float] = None

class AIAnalysisResponse(BaseModel):
    category: str
    title: str
    confidence: float
    severity: str
    explanation: str
    bounding_box: Dict[str, float]
    detected_features: List[str]
    is_demo: bool = True

class RiskBreakdownResponse(BaseModel):
    score: int
    priority: str
    severity_points: int
    traffic_risk_points: int
    sensitive_place_points: int
    duplicate_points: int
    age_points: int

class AssignWorkerRequest(BaseModel):
    worker_id: str

class VerifyRepairRequest(BaseModel):
    after_image: str

class VerificationResponse(BaseModel):
    verified: bool
    ai_confidence: float
    location_match: float
    before_detected: bool
    after_detected: bool
    message: str

class NMCTicketResponse(BaseModel):
    success: bool
    nmc_ticket_id: str
    status: str
    timestamp: str
    note: str

class CivicPulseResponse(BaseModel):
    city_health_score: int
    total_reported: int
    resolution_rate: float
    avg_response_hours: float
    category_health: Dict[str, int]
    weekly_trend: List[Dict[str, Any]]
