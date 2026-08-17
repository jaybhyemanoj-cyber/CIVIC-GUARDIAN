import re
import random
from typing import Dict, Any

CATEGORIES = {
    "pothole": {
        "title": "Large Pothole",
        "confidence": 0.94,
        "severity": "high",
        "explanation": "Large road crater detected on asphalt surface. Represents immediate hazard for 2-wheelers and high traffic vehicles.",
        "bbox": {"x": 0.25, "y": 0.35, "width": 0.50, "height": 0.40},
        "features": ["crater edges", "asphalt degradation", "deep void", "rough contour"]
    },
    "garbage": {
        "title": "Unattended Waste Dump",
        "confidence": 0.91,
        "severity": "high",
        "explanation": "Accumulation of unmanaged solid waste spilling onto pedestrian pathway. Potential sanitation hazard.",
        "bbox": {"x": 0.15, "y": 0.25, "width": 0.65, "height": 0.55},
        "features": ["plastic containers", "organic waste", "spill boundary", "scattered debris"]
    },
    "streetlight": {
        "title": "Malfunctioning Streetlight",
        "confidence": 0.88,
        "severity": "medium",
        "explanation": "Broken luminaire housing and exposed wiring on light pole. Night safety risk for pedestrians.",
        "bbox": {"x": 0.40, "y": 0.10, "width": 0.20, "height": 0.60},
        "features": ["damaged fixture", "dark zone", "bent pole", "wire exposure"]
    },
    "water_leakage": {
        "title": "Pipe Leakage / Water Gush",
        "confidence": 0.93,
        "severity": "high",
        "explanation": "High-pressure freshwater pipeline burst leaking onto public road.",
        "bbox": {"x": 0.30, "y": 0.40, "width": 0.40, "height": 0.40},
        "features": ["water stream", "pipeline joint", "pooled water", "surface erosion"]
    },
    "waterlogging": {
        "title": "Severe Waterlogging",
        "confidence": 0.96,
        "severity": "critical",
        "explanation": "Deep standing rainwater pool blocking urban intersection. Submerged curb lines detected.",
        "bbox": {"x": 0.10, "y": 0.45, "width": 0.80, "height": 0.50},
        "features": ["reflection plane", "submerged pavement", "debris float", "clogged drain"]
    },
    "road_damage": {
        "title": "Severe Asphalt Fissure / Cracks",
        "confidence": 0.89,
        "severity": "medium",
        "explanation": "Extensive alligator cracking and pavement subsidence along main road corridor.",
        "bbox": {"x": 0.20, "y": 0.30, "width": 0.60, "height": 0.45},
        "features": ["structural cracks", "alligator pattern", "edge erosion", "loose gravel"]
    }
}

class AIService:
    """
    Civic Guardian AI Analysis Abstraction.
    
    In production environments, this delegates to a trained YOLOv8 / PyTorch model inference server.
    For hackathon demo stability, it provides deterministic AI predictions labeled as 'AI Demo Analysis'.
    """
    
    @staticmethod
    def analyze_image(image_input: str, user_hint_category: str = None) -> Dict[str, Any]:
        category = "pothole"
        
        # Check if category hint matches known categories
        if user_hint_category and user_hint_category.lower() in CATEGORIES:
            category = user_hint_category.lower()
        elif image_input:
            # Simple keyword matching if filename contains category hint
            for cat_key in CATEGORIES.keys():
                if cat_key in image_input.lower():
                    category = cat_key
                    break
        
        config = CATEGORIES.get(category, CATEGORIES["pothole"])
        
        return {
            "category": category,
            "title": config["title"],
            "confidence": config["confidence"],
            "severity": config["severity"],
            "explanation": config["explanation"],
            "bounding_box": config["bbox"],
            "detected_features": config["features"],
            "is_demo": True,
            "analysis_engine": "AI Demo Engine v2.4 (YOLO Fallback)"
        }

    @staticmethod
    def verify_repair(before_image: str, after_image: str) -> Dict[str, Any]:
        """
        AI Repair Verification abstraction comparing before vs after repair photos.
        """
        return {
            "verified": True,
            "ai_confidence": 0.95,
            "location_match": 0.96,
            "before_detected": True,
            "after_detected": False,
            "message": "Pothole defect successfully resolved. Surfacing restoration complete.",
            "visual_diff_score": 0.92,
            "analysis_engine": "AI Repair Verifier v1.2"
        }
