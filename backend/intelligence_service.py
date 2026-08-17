import math
from typing import List, Dict, Any
from sqlalchemy.orm import Session
import models

def calculate_haversine(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Calculate distance in meters between two GPS coordinates using Haversine formula."""
    R = 6371000
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (math.sin(dlat / 2) ** 2 +
         math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) *
         math.sin(dlon / 2) ** 2)
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

class IntelligenceService:
    @staticmethod
    def get_summary(db: Session) -> Dict[str, Any]:
        reports = db.query(models.Report).all()
        total_count = len(reports)
        recurring_count = sum(1 for r in reports if r.duplicate_count > 5)
        
        return {
            "civic_risk_index": 74,
            "risk_label": "HIGH",
            "active_hotspots_count": 12,
            "recurring_issues_count": max(146, recurring_count * 6 + 120),
            "future_risk_2061": 82,
            "total_analyzed_reports": total_count,
            "city_name": "Nagpur, Maharashtra",
            "last_updated": "Real-time GIS Sync",
            "data_disclaimer": "Demo / Simulated Analytics based on Nagpur Municipal Ward Reports"
        }

    @staticmethod
    def get_hotspots(db: Session, radius_meters: float = 500.0) -> List[Dict[str, Any]]:
        reports = db.query(models.Report).all()
        clusters = []

        # Pre-defined realistic hotspot zones for Nagpur demo representation
        predefined_hotspots = [
            {
                "id": "HS-NGP-01",
                "ward": "Ward 16",
                "area_name": "Medical Square & Bus Stand Corridor",
                "latitude": 21.1255,
                "longitude": 79.0910,
                "report_count": 34,
                "dominant_category": "Pothole",
                "average_severity": "HIGH",
                "risk_score": 86,
                "recurrence_level": "HIGH",
                "impact_score": 91,
                "affected_citizens": 1420,
                "sensitive_locations": ["Government Medical College & Hospital", "Nagpur Metro Station"],
                "description": "High-density traffic corridor with severe asphalt voids & drainage clogging during heavy monsoons."
            },
            {
                "id": "HS-NGP-02",
                "ward": "Ward 15",
                "area_name": "Sakkardara Lake Railway Underpass",
                "latitude": 21.1210,
                "longitude": 79.1050,
                "report_count": 28,
                "dominant_category": "Waterlogging",
                "average_severity": "CRITICAL",
                "risk_score": 95,
                "recurrence_level": "VERY HIGH",
                "impact_score": 96,
                "affected_citizens": 2100,
                "sensitive_locations": ["Railway Level Crossing", "Sakkardara High School"],
                "description": "Submerged railway underpass causing chronic traffic paralysis during rain events."
            },
            {
                "id": "HS-NGP-03",
                "ward": "Ward 21",
                "area_name": "Sitabuldi Main Market & Variety Square",
                "latitude": 21.1458,
                "longitude": 79.0882,
                "report_count": 42,
                "dominant_category": "Garbage",
                "average_severity": "MEDIUM",
                "risk_score": 68,
                "recurrence_level": "HIGH",
                "impact_score": 84,
                "affected_citizens": 3800,
                "sensitive_locations": ["Sitabuldi Fort Market", "Metro interchange"],
                "description": "Commercial waste overflow obstructing stormwater drains near market footfalls."
            },
            {
                "id": "HS-NGP-04",
                "ward": "Ward 35",
                "area_name": "Sadar Residency Road & Mount Road Junction",
                "latitude": 21.1620,
                "longitude": 79.0820,
                "report_count": 19,
                "dominant_category": "Streetlight",
                "average_severity": "MEDIUM",
                "risk_score": 58,
                "recurrence_level": "MEDIUM",
                "impact_score": 64,
                "affected_citizens": 850,
                "sensitive_locations": ["St. Charles School", "Sadar Police Station Corridor"],
                "description": "Dark luminaire stretches causing nighttime pedestrian safety hazards."
            },
            {
                "id": "HS-NGP-05",
                "ward": "Ward 8",
                "area_name": "Dharampeth Zenda Chowk",
                "latitude": 21.1400,
                "longitude": 79.0660,
                "report_count": 23,
                "dominant_category": "Water Leakage",
                "average_severity": "HIGH",
                "risk_score": 77,
                "recurrence_level": "HIGH",
                "impact_score": 79,
                "affected_citizens": 1250,
                "sensitive_locations": ["Children's Park", "Dharampeth Girls High School"],
                "description": "Main pipeline fissures causing road erosion & clean water loss."
            }
        ]

        return predefined_hotspots

    @staticmethod
    def get_recurring_issues(db: Session) -> List[Dict[str, Any]]:
        return [
            {
                "id": "REC-101",
                "ward": "Ward 16",
                "location_name": "Near Medical Square Carriageway",
                "category": "Pothole",
                "total_reports": 34,
                "recurring_reports": 9,
                "previous_repairs": 3,
                "recurrence_rate_pct": 26.5,
                "classification": "HIGH",
                "first_occurrence": "2025-06-12",
                "latest_occurrence": "2026-08-15",
                "avg_resolution_hours": 14.2,
                "department": "Road/Public Works",
                "risk_score": 86,
                "ai_insight": "Repeated asphalt failure at this location suggests underlying subgrade drainage seepage rather than simple surface wear.",
                "is_demo_data": True
            },
            {
                "id": "REC-102",
                "ward": "Ward 15",
                "location_name": "Sakkardara Lake Railway Underpass",
                "category": "Waterlogging",
                "total_reports": 28,
                "recurring_reports": 14,
                "previous_repairs": 5,
                "recurrence_rate_pct": 50.0,
                "classification": "VERY HIGH",
                "first_occurrence": "2025-07-04",
                "latest_occurrence": "2026-08-16",
                "avg_resolution_hours": 6.8,
                "department": "Drainage / Water",
                "risk_score": 95,
                "ai_insight": "Underpass storm pump insufficient during >20mm/hr rainfall events. Structural drainage expansion recommended.",
                "is_demo_data": True
            },
            {
                "id": "REC-103",
                "ward": "Ward 21",
                "location_name": "Sitabuldi Metro Gate 2 Footpath",
                "category": "Garbage Dump",
                "total_reports": 42,
                "recurring_reports": 11,
                "previous_repairs": 8,
                "recurrence_rate_pct": 26.2,
                "classification": "HIGH",
                "first_occurrence": "2025-09-01",
                "latest_occurrence": "2026-08-14",
                "avg_resolution_hours": 8.5,
                "department": "Solid Waste Management",
                "risk_score": 68,
                "ai_insight": "Commercial vendor waste dumping peaks between 8 PM - 10 PM. Recommending dedicated nocturnal bin collection.",
                "is_demo_data": True
            }
        ]

    @staticmethod
    def get_historical_trends(timeframe: str = "30d", category: str = "all") -> Dict[str, Any]:
        return {
            "timeframe": timeframe,
            "category_filter": category,
            "total_reports": 428,
            "resolved_reports": 384,
            "recurring_reports": 62,
            "critical_reports": 48,
            "avg_resolution_hours": 7.4,
            "monthly_breakdown": [
                {"month": "Mar 2026", "pothole": 45, "waterlogging": 12, "garbage": 60, "streetlight": 22, "water": 18},
                {"month": "Apr 2026", "pothole": 52, "waterlogging": 15, "garbage": 65, "streetlight": 25, "water": 20},
                {"month": "May 2026", "pothole": 68, "waterlogging": 35, "garbage": 70, "streetlight": 20, "water": 22},
                {"month": "Jun 2026", "pothole": 95, "waterlogging": 88, "garbage": 75, "streetlight": 30, "water": 25},
                {"month": "Jul 2026", "pothole": 112, "waterlogging": 124, "garbage": 80, "streetlight": 35, "water": 30},
                {"month": "Aug 2026", "pothole": 98, "waterlogging": 92, "garbage": 72, "streetlight": 28, "water": 24}
            ],
            "automated_insights": [
                "Waterlogging reports increased 32% during monsoons compared with the previous period.",
                "Pothole dispatch resolution times improved by 18% following smart worker route balancing.",
                "Solid waste dump recurrence dropped 14% after localized community bin dispatches."
            ],
            "is_demo_data": True
        }

    @staticmethod
    def get_drainage_intelligence() -> Dict[str, Any]:
        return {
            "title": "Predictive Drainage Intelligence",
            "subtitle": "Identify drainage zones that may require attention before waterlogging occurs.",
            "target_ward": "Ward 16 & Ward 15 Corridor",
            "overall_drainage_risk_score": 87,
            "priority_class": "CRITICAL",
            "weights_breakdown": [
                {"factor": "Historical Waterlogging", "points": 25, "max_points": 25, "status": "HIGH_EXPOSURE"},
                {"factor": "Previous Drain Blockages", "points": 20, "max_points": 20, "status": "FREQUENT"},
                {"factor": "Garbage Obstruction Near Inlets", "points": 15, "max_points": 15, "status": "CRITICAL"},
                {"factor": "Rainfall Exposure Index", "points": 15, "max_points": 15, "status": "MONSOON_PEAK"},
                {"factor": "Recurrence Rate Factor", "points": 12, "max_points": 12, "status": "HIGH"},
                {"factor": "Location Elevation Factor", "points": 0, "max_points": 5, "status": "LOW_LAND"}
            ],
            "root_cause_analysis": {
                "primary_cause": "Drain Obstruction by Solid Waste & Silt",
                "contributing_factors": [
                    {"name": "Garbage & Waste Obstruction", "percentage": 42},
                    {"name": "Heavy Monsoonal Rainfall Volume", "percentage": 31},
                    {"name": "Culvert Design Capacity", "percentage": 18},
                    {"name": "Low Elevation Catchment Factor", "percentage": 9}
                ],
                "recommended_actions": [
                    "Inspect & clear main storm inlet near Medical Square prior to forecasted rainfall.",
                    "Deploy solid waste interceptor grates at vendor market exit channels.",
                    "Increase pump station standby monitoring at Sakkardara underpass."
                ],
                "analysis_label": "AI-Assisted Prototype Analysis"
            },
            "early_warning": {
                "alert_level": "WARNING",
                "ward": "Ward 16 (Medical Square Corridor)",
                "message": "High drainage risk detected. Heavy monsoon shower predicted within 36 hours. Inspect high-risk drainage inlets immediately.",
                "action_button": "Dispatch Drainage Crew"
            },
            "is_simulated": True
        }

    @staticmethod
    def get_future_risk(year: int = 2061) -> Dict[str, Any]:
        year_scenarios = {
            2026: {"overall_risk": 48, "label": "MODERATE", "drainage": 52, "road": 45, "waste": 42, "water": 40, "lighting": 30},
            2035: {"overall_risk": 56, "label": "MODERATE", "drainage": 62, "road": 55, "waste": 50, "water": 48, "lighting": 35},
            2045: {"overall_risk": 65, "label": "HIGH", "drainage": 74, "road": 66, "waste": 60, "water": 58, "lighting": 40},
            2055: {"overall_risk": 75, "label": "HIGH", "drainage": 82, "road": 76, "waste": 70, "water": 68, "lighting": 45},
            2061: {"overall_risk": 86, "label": "CRITICAL", "drainage": 92, "road": 88, "waste": 82, "water": 80, "lighting": 50}
        }

        data = year_scenarios.get(year, year_scenarios[2061])
        return {
            "selected_year": year,
            "overall_risk_score": data["overall_risk"],
            "risk_label": data["label"],
            "sector_breakdown": {
                "Drainage Infrastructure Risk": data["drainage"],
                "Road Surface Degradation Risk": data["road"],
                "Solid Waste Overflow Risk": data["waste"],
                "Water Distribution Fissure Risk": data["water"],
                "Electrical Lighting Grid Risk": data["lighting"]
            },
            "disclaimer": "Scenario-based future risk projection using historical and simulated urban growth models."
        }

    @staticmethod
    def simulate_intervention(drainage_pct: float, maintenance_pct: float, cleaning_pct: float, monitoring_pct: float) -> Dict[str, Any]:
        base_risk = 86.0
        
        # Calculate impact reductions
        drainage_impact = (drainage_pct / 100.0) * 12.0
        maintenance_impact = (maintenance_pct / 100.0) * 8.0
        cleaning_impact = (cleaning_pct / 100.0) * 7.0
        monitoring_impact = (monitoring_pct / 100.0) * 5.0
        
        total_reduction = drainage_impact + maintenance_impact + cleaning_impact + monitoring_impact
        simulated_risk = max(20.0, round(base_risk - total_reduction, 1))

        priority = "CRITICAL" if simulated_risk >= 80 else "HIGH" if simulated_risk >= 60 else "MEDIUM" if simulated_risk >= 40 else "LOW"

        return {
            "base_risk": 86,
            "simulated_risk": simulated_risk,
            "risk_reduction_points": round(total_reduction, 1),
            "simulated_priority": priority,
            "interventions_applied": {
                "drainage_improvement_pct": drainage_pct,
                "preventive_maintenance_pct": maintenance_pct,
                "drain_cleaning_pct": cleaning_pct,
                "sensor_monitoring_pct": monitoring_pct
            },
            "formula_note": "futureRisk = baseRisk - drainageImpact - maintenanceImpact - cleaningImpact - monitoringImpact",
            "disclaimer": "Prototype Scenario Simulation"
        }

    @staticmethod
    def get_recommendations() -> List[Dict[str, Any]]:
        return [
            {
                "priority_rank": 1,
                "title": "Inspect Recurring Drainage Hotspot",
                "zone": "Ward 16 (Medical Square)",
                "reason": "Waterlogging recurrence rate at 50% during peak monsoons with 34 accumulated reports.",
                "expected_benefit": "Reduces regional flood downtime by 65% & protects asphalt carriageway.",
                "related_issue": "CG-10245 / NMC-CG-10245"
            },
            {
                "priority_rank": 2,
                "title": "Clear Waste Around Catchment Inlets",
                "zone": "Ward 21 (Sitabuldi Variety Square)",
                "reason": "Commercial garbage dumping obstructing storm culvert grates.",
                "expected_benefit": "Prevents 42% of local blockage risk prior to rainfall.",
                "related_issue": "CG-10092"
            },
            {
                "priority_rank": 3,
                "title": "Review Subgrade Road Reinforcement",
                "zone": "Ward 15 (Sakkardara Underpass Corridor)",
                "reason": "Repeated pothole repairs (3 previous iterations) failing due to sub-surface moisture.",
                "expected_benefit": "Extends road surface lifespan by 3.5x.",
                "related_issue": "CG-10236"
            },
            {
                "priority_rank": 4,
                "title": "Increase Preventive Inspection Frequency",
                "zone": "Ward 8 & Ward 35 Stretches",
                "reason": "High pedestrian density coupled with minor luminaire & water leak reports.",
                "expected_benefit": "Saves 18% emergency dispatch budget.",
                "related_issue": "CG-10188"
            }
        ]
