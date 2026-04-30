# AI Career Intelligence Platform

A hackathon-winning full stack application for intelligent resume matching, skill gap analysis, and tailored career growth recommendations.

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion/Recharts (runs on port 5173)
- **Backend**: FastAPI + SQLite + Scikit-Learn/NLP rules (runs on port 8000)

## Features Included
1. **Resume Intelligence**: Parses PDF/DOCX and runs skill extraction.
2. **Job Description Matching**: Semantic similarity and precise technical skill gap identification.
3. **Smart Match Score**: Animated circular progress visualization.
4. **Career Simulator**: See how your match score improves by learning missing skills.
5. **Project Recommendations**: Tailored mini-projects to fill skill gaps.
6. **Learning Roadmap**: Automated 4-week study plans for missing skills.
7. **Bullet Rewriter**: Mock AI generation of professional impactful resume bullet points.
8. **Job Recommendation Board**: Fetch recommended jobs matching your profile.

## Setup Instructions

Make sure you have Node.js and Python 3.10+ installed.

### 1. Run Backend
```bash
cd backend
python -m venv venv
# Activate virtual environment (Windows Powershell)
.\venv\Scripts\Activate.ps1
# Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```
Backend API will be accessible at `http://localhost:8000`. You can view the docs at `http://localhost:8000/docs`.

### 2. Run Frontend
In a new terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend App will be available at `http://localhost:5173`.

Enjoy!
