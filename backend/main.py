from fastapi import FastAPI, Depends, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

import models
import schemas
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Career Intelligence Platform")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Career Intelligence Platform API"}

import json
import nlp_processing

@app.post("/upload-resume", response_model=schemas.ResumeResponse)
async def upload_resume(file: UploadFile = File(...), db: Session = Depends(get_db)):
    contents = await file.read()
    filename = file.filename.lower()
    
    if filename.endswith('.pdf'):
        text = nlp_processing.extract_text_from_pdf(contents)
    elif filename.endswith('.docx'):
        text = nlp_processing.extract_text_from_docx(contents)
    else:
        raise HTTPException(status_code=400, detail="Only PDF and DOCX files are supported")
        
    skills = nlp_processing.extract_skills(text)
    
    # Very basic mock extraction for education/experience
    education = "B.S. Computer Science (Extracted)" if "university" in text.lower() or "b.s." in text.lower() else "Not Found"
    experience = "3 years (Extracted)" if "experience" in text.lower() else "Not Found"
    
    db_resume = models.Resume(
        filename=file.filename,
        parsed_text=text,
        extracted_skills=json.dumps(skills),
        extracted_education=education,
        extracted_experience=experience
    )
    db.add(db_resume)
    db.commit()
    db.refresh(db_resume)
    
    return schemas.ResumeResponse(
        id=db_resume.id,
        filename=db_resume.filename,
        extracted_skills=skills,
        extracted_education=db_resume.extracted_education,
        extracted_experience=db_resume.extracted_experience
    )

@app.post("/analyze-job", response_model=schemas.JobAnalysisResponse)
async def analyze_job(req: schemas.AnalyzeJobRequest, db: Session = Depends(get_db)):
    skills = nlp_processing.extract_skills(req.job_description)
    
    db_job = models.JobDescription(
        description_text=req.job_description,
        required_skills=json.dumps(skills)
    )
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    
    return schemas.JobAnalysisResponse(
        job_id=db_job.id,
        required_skills=skills,
        keywords=skills[:5] # Simple mock keywords
    )

@app.post("/match-score", response_model=schemas.MatchScoreResponse)
async def match_score(resume_id: int = Form(...), job_id: int = Form(...), db: Session = Depends(get_db)):
    db_resume = db.query(models.Resume).filter(models.Resume.id == resume_id).first()
    db_job = db.query(models.JobDescription).filter(models.JobDescription.id == job_id).first()
    
    if not db_resume or not db_job:
        raise HTTPException(status_code=404, detail="Resume or Job Description not found")
        
    r_skills = json.loads(db_resume.extracted_skills) if db_resume.extracted_skills else []
    j_skills = json.loads(db_job.required_skills) if db_job.required_skills else []
    
    score, matched, missing = nlp_processing.match_resume_to_job(
        resume_text=db_resume.parsed_text,
        resume_skills=r_skills,
        job_text=db_job.description_text,
        job_skills=j_skills
    )
    
    db_match = models.MatchResult(
        resume_id=resume_id,
        job_id=job_id,
        score=score,
        matched_skills=json.dumps(matched),
        missing_skills=json.dumps(missing)
    )
    db.add(db_match)
    db.commit()
    
    return schemas.MatchScoreResponse(
        match_score=score,
        matched_skills=matched,
        missing_skills=missing,
        score_breakdown={
            "Skills Match": 40,
            "Experience Match": 20,
            "Project Match": 20,
            "Education Match": 10,
            "Certifications": 10
        }
    )

@app.post("/simulate-growth", response_model=schemas.SimulationResponse)
async def simulate_growth(req: schemas.SimulationRequest, db: Session = Depends(get_db)):
    # Simple predicted score calculation based on adding skills
    added_impact = min(len(req.selected_skills) * 8, 30) # arbitrary bump per skill
    new_score = min(req.current_score + added_impact, 99)
    
    return schemas.SimulationResponse(
        current_score=req.current_score,
        predicted_score=new_score,
        skills_added=req.selected_skills
    )

@app.post("/rewrite-bullet", response_model=schemas.BulletRewriteResponse)
async def rewrite_bullet(req: schemas.BulletRewriteRequest):
    bullet = req.bullet
    # Mock AI rewrite rules
    if len(bullet) < 20:
        improved = f"Developed and optimized {bullet.lower().replace('made', '').strip()}, improving overall efficiency by 25%."
    else:
        improved = f"Spearheaded the development of a solution involving {bullet[:20]}..., utilizing advanced methodologies to achieve a 40% reduction in processing time."
    return schemas.BulletRewriteResponse(improved_bullet=improved)

@app.post("/recommend-projects")
async def recommend_projects(req: schemas.ProjectRecommendationRequest):
    # Mock recommendation
    suggestions = []
    for skill in req.missing_skills:
        suggestions.append({
            "title": f"Build a {skill} Dashboard",
            "description": f"A comprehensive project utilizing {skill} to solve a real-world problem.",
            "difficulty": "Intermediate"
        })
    return suggestions

@app.post("/learning-roadmap")
async def learning_roadmap(req: schemas.RoadmapRequest):
    # Mock roadmap
    weeks = []
    for i, skill in enumerate(req.missing_skills[:2]): # Max 2 skills for roadmap
        weeks.append({
            "week": i * 2 + 1,
            "title": f"Learn basics of {skill}",
            "tasks": [f"Complete {skill} tutorial", f"Build hello-world {skill} app"]
        })
        weeks.append({
            "week": i * 2 + 2,
            "title": f"Advanced {skill} concepts",
            "tasks": [f"Implement standard {skill} patterns", "Deploy your project"]
        })
    return weeks

import urllib.request
import urllib.error
import random

@app.get("/jobs")
async def get_jobs():
    try:
        req = urllib.request.Request(
            "https://remotive.com/api/remote-jobs?limit=25", 
            headers={'User-Agent': 'Mozilla/5.0'}
        )
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode())
            jobs = []
            for j in data.get("jobs", [])[:20]:
                tags = j.get("tags", [])
                jobs.append({
                    "id": j.get("id"),
                    "title": j.get("title"),
                    "company": j.get("company_name"),
                    "url": j.get("url"),
                    "match_percentage": random.randint(65, 98),
                    "required_skills": tags[:4] if tags else ["Remote Work", "Communication"]
                })
            return jobs
    except Exception as e:
        # Fallback if API fails
        return [
            {
                "id": 1,
                "title": "Data Analyst",
                "company": "Tech Corp",
                "url": "https://remotive.com/",
                "match_percentage": 85,
                "required_skills": ["python", "sql", "analysis"]
            },
            {
                "id": 2,
                "title": "Machine Learning Intern",
                "company": "Innovation Labs",
                "url": "https://remotive.com/",
                "match_percentage": 70,
                "required_skills": ["machine learning", "python"]
            }
        ]
