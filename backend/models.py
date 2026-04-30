from sqlalchemy import Column, ForeignKey, Integer, String, Float, Text, DateTime
from sqlalchemy.orm import relationship
import datetime
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    name = Column(String)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    resumes = relationship("Resume", back_populates="owner")

class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    filename = Column(String)
    parsed_text = Column(Text)
    extracted_skills = Column(String) # Comma-separated or JSON string
    extracted_education = Column(String, nullable=True)
    extracted_experience = Column(String, nullable=True)
    
    owner = relationship("User", back_populates="resumes")
    match_results = relationship("MatchResult", back_populates="resume")

class JobDescription(Base):
    __tablename__ = "job_descriptions"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=True)
    description_text = Column(Text)
    required_skills = Column(String)
    experience_level = Column(String, nullable=True)
    
    match_results = relationship("MatchResult", back_populates="job")

class MatchResult(Base):
    __tablename__ = "match_results"

    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"))
    job_id = Column(Integer, ForeignKey("job_descriptions.id"))
    score = Column(Float)
    matched_skills = Column(String)
    missing_skills = Column(String)
    
    resume = relationship("Resume", back_populates="match_results")
    job = relationship("JobDescription", back_populates="match_results")

class RecommendedJob(Base):
    __tablename__ = "recommended_jobs"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    company = Column(String)
    required_skills = Column(String)
    match_percentage = Column(Float)
