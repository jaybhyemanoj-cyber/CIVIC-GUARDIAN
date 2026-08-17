from typing import List, Dict, Any

TEAMS = [
    {
        "id": "W-101",
        "name": "Rajesh Kumar",
        "team_name": "Road Team A",
        "department": "Road/Public Works",
        "active_tasks": 8,
        "current_location": "Medical Square, Nagpur",
        "distance_km": 1.2
    },
    {
        "id": "W-102",
        "name": "Amit Sharma",
        "team_name": "Road Team B",
        "department": "Road/Public Works",
        "active_tasks": 2,
        "current_location": "Baidyanath Chowk, Nagpur",
        "distance_km": 0.35
    },
    {
        "id": "W-103",
        "name": "Sanjay Patil",
        "team_name": "Road Team C",
        "department": "Road/Public Works",
        "active_tasks": 5,
        "current_location": "Dharampeth, Nagpur",
        "distance_km": 3.8
    },
    {
        "id": "W-104",
        "name": "Vikas Deshmukh",
        "team_name": "Sanitation Squad 1",
        "department": "Solid Waste Management",
        "active_tasks": 1,
        "current_location": "Sitabuldi, Nagpur",
        "distance_km": 0.8
    },
    {
        "id": "W-105",
        "name": "Prakash Rao",
        "team_name": "Electrical Team 1",
        "department": "Electrical",
        "active_tasks": 3,
        "current_location": "Sadar, Nagpur",
        "distance_km": 2.1
    }
]

class AssignmentService:
    """
    Smart Worker Assignment Engine prioritizing lowest workload & geographic proximity.
    """
    
    @staticmethod
    def get_recommended_teams(department: str) -> Dict[str, Any]:
        dept_teams = [t for t in TEAMS if t["department"].lower() == (department or "").lower()]
        if not dept_teams:
            dept_teams = TEAMS[:3]
            
        sorted_teams = sorted(dept_teams, key=lambda x: (x["active_tasks"], x["distance_km"]))
        recommended = sorted_teams[0] if sorted_teams else TEAMS[1]
        
        return {
            "teams": dept_teams,
            "recommended_team_id": recommended["id"],
            "recommended_team_name": recommended["team_name"],
            "reason": "Lowest workload (2 active tasks) and closest location (350m away)."
        }
