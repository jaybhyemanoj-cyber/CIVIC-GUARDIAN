from typing import Dict, Any

DEPARTMENT_MAP = {
    "pothole": "Road/Public Works",
    "road_damage": "Road/Public Works",
    "garbage": "Solid Waste Management",
    "streetlight": "Electrical",
    "water_leakage": "Public Health Engineering",
    "waterlogging": "Drainage / Water"
}

DEPARTMENT_DETAILS = {
    "Road/Public Works": {"code": "PWD-NMC", "contact": "pwd@nmc.gov.in", "sla": "4 Hours"},
    "Solid Waste Management": {"code": "SWM-NMC", "contact": "swm@nmc.gov.in", "sla": "6 Hours"},
    "Electrical": {"code": "ELEC-NMC", "contact": "electrical@nmc.gov.in", "sla": "12 Hours"},
    "Public Health Engineering": {"code": "PHE-NMC", "contact": "phe@nmc.gov.in", "sla": "4 Hours"},
    "Drainage / Water": {"code": "DRAIN-NMC", "contact": "drainage@nmc.gov.in", "sla": "8 Hours"}
}

class RoutingService:
    """
    Department Routing Service mapping issue categories to NMC operational departments.
    """
    
    @staticmethod
    def recommend_department(category: str) -> Dict[str, Any]:
        cat = (category or "pothole").lower()
        dept_name = DEPARTMENT_MAP.get(cat, "Road/Public Works")
        details = DEPARTMENT_DETAILS.get(dept_name, DEPARTMENT_DETAILS["Road/Public Works"])
        
        return {
            "department": dept_name,
            "department_code": details["code"],
            "sla": details["sla"],
            "note": "Prototype intelligent routing recommendation for Nagpur Municipal Corporation."
        }
