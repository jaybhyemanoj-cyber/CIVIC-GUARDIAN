import datetime
import random
from typing import Dict, Any

class NMCMockService:
    """
    Mock Integration Endpoint simulating NMC Complaint Registration Portal.
    """
    
    @staticmethod
    def create_mock_complaint(report_id: str, category: str, department: str) -> Dict[str, Any]:
        nmc_ticket_num = report_id.replace("CG-", "") if "CG-" in report_id else str(random.randint(10000, 99999))
        nmc_id = f"NMC-CG-{nmc_ticket_num}"
        
        return {
            "success": True,
            "nmc_ticket_id": nmc_id,
            "status": "REGISTERED",
            "timestamp": datetime.datetime.utcnow().isoformat() + "Z",
            "department": department,
            "integration_label": "PROTOTYPE / SIMULATED NMC INTEGRATION",
            "note": "Complaint data successfully converted to NMC complaint format and registered in mock municipal portal database."
        }
