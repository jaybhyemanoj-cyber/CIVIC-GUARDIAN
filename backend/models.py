import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, Text, ForeignKey, JSON
from sqlalchemy.orm import relationship
from database import Base

class Report(Base):
    __tablename__ = "reports"

    id = Column(String, primary_key=True, index=True) # e.g. CG-10245
    category = Column(String, index=True) # pothole, garbage, streetlight, water_leakage, waterlogging, road_damage
    title = Column(String)
    description = Column(Text, nullable=True)
    before_image = Column(String)
    after_image = Column(String, nullable=True)
    latitude = Column(Float)
    longitude = Column(Float)
    location_name = Column(String)
    ward = Column(String, default="Ward 16")
    
    confidence = Column(Float, default=0.92)
    risk_score = Column(Integer, default=50) # 0 - 100
    priority = Column(String, default="MEDIUM") # CRITICAL, HIGH, MEDIUM, LOW
    department = Column(String) # Road/Public Works, Solid Waste Management, Electrical, etc.
    status = Column(String, default="REPORTED") # REPORTED, ASSIGNED, IN_PROGRESS, VERIFIED, RESOLVED
    
    assigned_worker = Column(String, nullable=True)
    nmc_ticket_id = Column(String, nullable=True)
    
    verification_score = Column(Float, nullable=True)
    location_match_score = Column(Float, nullable=True)
    duplicate_count = Column(Integer, default=0)
    
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

class Department(Base):
    __tablename__ = "departments"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    code = Column(String)
    active_tickets = Column(Integer, default=0)
    resolved_tickets = Column(Integer, default=0)

class Worker(Base):
    __tablename__ = "workers"

    id = Column(String, primary_key=True, index=True) # e.g. W-101
    name = Column(String)
    department = Column(String)
    team_name = Column(String) # Road Team A, Road Team B, etc.
    active_tasks = Column(Integer, default=0)
    completed_tasks = Column(Integer, default=0)
    current_location = Column(String, default="Sitabuldi, Nagpur")
    status = Column(String, default="AVAILABLE") # AVAILABLE, BUSY, OFFLINE

class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    role = Column(String) # CITIZEN, OFFICER, FIELD_WORKER
    title = Column(String)
    message = Column(String)
    report_id = Column(String, nullable=True)
    read = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
