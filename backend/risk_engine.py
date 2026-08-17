from typing import Dict, Any

SENSITIVE_KEYWORDS = [
    "medical", "hospital", "school", "college", "station", "bus", "railway", 
    "market", "sitabuldi", "square", "dharampeth", "aiims", "vnit"
]

class RiskEngine:
    """
    Transparent Civic Guardian Risk Calculation Engine.
    Computes a risk score from 0 to 100 based on 5 deterministic pillars.
    """
    
    @staticmethod
    def calculate_risk(
        severity: str,
        location_name: str,
        duplicate_count: int = 0,
        is_arterial_road: bool = True,
        age_days: int = 1
    ) -> Dict[str, Any]:
        
        # 1. Severity points (Max 30)
        sev_lower = (severity or "medium").lower()
        if sev_lower == "critical":
            sev_pts = 30
        elif sev_lower == "high":
            sev_pts = 25
        elif sev_lower == "medium":
            sev_pts = 15
        else:
            sev_pts = 10
            
        # 2. Traffic Risk points (Max 25)
        traffic_pts = 25 if is_arterial_road else 12

        # 3. Near Sensitive Place (Max 20)
        loc_lower = (location_name or "").lower()
        is_sensitive = any(kw in loc_lower for kw in SENSITIVE_KEYWORDS)
        sensitive_pts = 20 if is_sensitive else 8
        
        # 4. Duplicate Reports (Max 15)
        # 1-3 reports = 5pts, 4-10 reports = 10pts, >10 reports = 15pts
        if duplicate_count >= 10:
            dup_pts = 15
        elif duplicate_count >= 3:
            dup_pts = 10
        elif duplicate_count >= 1:
            dup_pts = 5
        else:
            dup_pts = 0
            
        # 5. Age points (Max 10)
        age_pts = min(10, age_days * 2)
        
        total_score = min(100, sev_pts + traffic_pts + sensitive_pts + dup_pts + age_pts)
        
        # Priority classification
        if total_score >= 80:
            priority = "CRITICAL"
        elif total_score >= 60:
            priority = "HIGH"
        elif total_score >= 40:
            priority = "MEDIUM"
        else:
            priority = "LOW"
            
        return {
            "score": total_score,
            "priority": priority,
            "breakdown": {
                "severity_points": sev_pts,
                "traffic_risk_points": traffic_pts,
                "sensitive_place_points": sensitive_pts,
                "duplicate_points": dup_pts,
                "age_points": age_pts
            }
        }
