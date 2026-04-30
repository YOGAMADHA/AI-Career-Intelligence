from pydantic import BaseModel
from typing import List, Optional, Any

class ResumeResponse(BaseModel):
    id: int
    filename: str
    extracted_skills: List[str]
    extracted_education: Optional[str]
    extracted_experience: Optional[str]
    
    class Config:
        from_attributes = True

class JobAnalysisResponse(BaseModel):
    job_id: int
    required_skills: List[str]
    keywords: List[str]

class MatchScoreResponse(BaseModel):
    match_score: int
    matched_skills: List[str]
    missing_skills: List[dict] # e.g. [{"skill": "AWS", "impact": 12}]
    score_breakdown: dict

class SimulationRequest(BaseModel):
    current_score: int
    selected_skills: List[str]
    job_id: int
    resume_id: int

class SimulationResponse(BaseModel):
    current_score: int
    predicted_score: int
    skills_added: List[str]

class BulletRewriteRequest(BaseModel):
    bullet: str

class BulletRewriteResponse(BaseModel):
    improved_bullet: str

class ProjectRecommendationRequest(BaseModel):
    missing_skills: List[str]

class RoadmapRequest(BaseModel):
    missing_skills: List[str]

class AnalyzeJobRequest(BaseModel):
    job_description: str
