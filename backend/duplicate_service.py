import math
from typing import List, Dict, Any, Optional

def haversine_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """
    Calculate the great circle distance in meters between two points on Earth.
    """
    R = 6371000  # Earth radius in meters
    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    delta_phi = math.radians(lat2 - lat1)
    delta_lambda = math.radians(lon2 - lon1)

    a = math.sin(delta_phi / 2.0) ** 2 + \
        math.cos(phi1) * math.cos(phi2) * math.sin(delta_lambda / 2.0) ** 2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

    return R * c

class DuplicateService:
    """
    Geographic duplicate detection service enforcing Haversine radius limits.
    """
    
    @staticmethod
    def check_duplicates(
        category: str,
        lat: float,
        lng: float,
        existing_reports: List[Any],
        max_distance_meters: float = 100.0
    ) -> Dict[str, Any]:
        
        duplicates = []
        
        for report in existing_reports:
            # Check unresolved status
            status = getattr(report, "status", "REPORTED")
            if status in ["RESOLVED", "VERIFIED"]:
                continue
                
            report_cat = getattr(report, "category", "")
            if report_cat.lower() != category.lower():
                continue
                
            rep_lat = getattr(report, "latitude", 0.0)
            rep_lng = getattr(report, "longitude", 0.0)
            
            dist = haversine_distance(lat, lng, rep_lat, rep_lng)
            if dist <= max_distance_meters:
                duplicates.append({
                    "id": getattr(report, "id", ""),
                    "distance_meters": round(dist, 1),
                    "location_name": getattr(report, "location_name", ""),
                    "created_at": str(getattr(report, "created_at", ""))
                })
                
        is_duplicate = len(duplicates) > 0
        primary_match = duplicates[0] if is_duplicate else None
        
        return {
            "has_duplicate": is_duplicate,
            "duplicate_count": len(duplicates),
            "primary_match_id": primary_match["id"] if primary_match else None,
            "primary_distance_m": primary_match["distance_meters"] if primary_match else None,
            "nearby_reports": duplicates,
            "message": f"⚠ Similar issue already reported nearby ({len(duplicates)} reports within 100m)" if is_duplicate else "✓ No duplicate reports detected in 100m radius."
        }
