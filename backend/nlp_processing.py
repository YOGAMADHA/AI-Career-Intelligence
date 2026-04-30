import io
import re
import math
from collections import Counter
from typing import List, Dict, Tuple
from PyPDF2 import PdfReader
import docx

SKILLS_DB = [
    "python", "java", "c", "c++", "sql", "excel", "power bi", "tableau",
    "machine learning", "deep learning", "tensorflow", "pytorch",
    "aws", "azure", "docker", "kubernetes",
    "data analysis", "data visualization",
    "pandas", "numpy", "scikit-learn", "statistics",
    "react", "node", "javascript", "gcp", "fastapi", "django",
    "html", "css", "vue", "angular", "spring boot"
]

IMPACT_SCORE = {
    "aws": 12,
    "tensorflow": 10,
    "power bi": 8,
    "tableau": 7,
    "docker": 9,
    "kubernetes": 10
}

def extract_text_from_pdf(file_bytes: bytes) -> str:
    try:
        reader = PdfReader(io.BytesIO(file_bytes))
        text = ""
        for page in reader.pages:
            t = page.extract_text()
            if t: text += t + "\n"
        return text
    except:
        return ""

def extract_text_from_docx(file_bytes: bytes) -> str:
    try:
        doc = docx.Document(io.BytesIO(file_bytes))
        text = "\n".join([para.text for para in doc.paragraphs])
        return text
    except:
        return ""

def extract_skills(text: str) -> List[str]:
    text = text.lower()
    found_skills = []

    for skill in SKILLS_DB:
        # Improved word boundary check so "c" doesn't match inside "candidate"
        pattern = r'\b' + re.escape(skill) + r'\b'
        if re.search(pattern, text):
            # Format nicely for the UI (AWS instead of aws, Power Bi instead of power bi)
            found_skills.append(skill.title() if skill not in ['aws', 'sql', 'gcp'] else skill.upper())

    return list(set(found_skills))

def calculate_similarity(text1: str, text2: str) -> float:
    # A simple bag-of-words cosine similarity
    def get_cosine(vec1, vec2):
        intersection = set(vec1.keys()) & set(vec2.keys())
        numerator = sum([vec1[x] * vec2[x] for x in intersection])
        sum1 = sum([vec1[x] ** 2 for x in list(vec1.keys())])
        sum2 = sum([vec2[x] ** 2 for x in list(vec2.keys())])
        denominator = math.sqrt(sum1) * math.sqrt(sum2)
        if not denominator:
            return 0.0
        else:
            return float(numerator) / denominator
    
    words1 = re.findall(r'\w+', text1.lower())
    words2 = re.findall(r'\w+', text2.lower())
    return get_cosine(Counter(words1), Counter(words2))

def match_resume_to_job(resume_text: str, resume_skills: List[str], job_text: str, job_skills: List[str]) -> Tuple[int, List[str], List[Dict]]:
    # In case the job text has skills but they weren't passed properly
    if not job_skills and job_text:
        job_skills = extract_skills(job_text)
    if not resume_skills and resume_text:
        resume_skills = extract_skills(resume_text)
        
    sim_score = calculate_similarity(resume_text, job_text) 
    
    job_skills_lower = [s.lower() for s in job_skills]
    resume_skills_lower = [s.lower() for s in resume_skills]
    
    # Strictly matched and missing gaps logic precisely as requested
    missing_skills_list = list(set(job_skills_lower) - set(resume_skills_lower))
    matched_skills_list = list(set(job_skills_lower) & set(resume_skills_lower))
    
    skill_score = len(matched_skills_list) / len(job_skills_lower) if job_skills_lower else 0
    final_score = int((skill_score * 0.7 + sim_score * 0.3) * 100)
    
    if len(missing_skills_list) == len(job_skills_lower) and final_score < 20:
        final_score = 15 + int(sim_score * 10)
        
    final_score = min(max(final_score, 0), 100)
    
    missing_with_impact = []
    base_impact = int((60.0 / len(job_skills_lower))) if job_skills_lower else 5
    
    for m in missing_skills_list[:12]:
        # Calculate impact. Use defined score, else default scaled logic
        impact_val = IMPACT_SCORE.get(m, min(base_impact + 2, 25))
        missing_with_impact.append({
            "skill": m.title() if m not in ['aws', 'sql', 'gcp', 'css', 'html'] else m.upper(),
            "impact": impact_val
        })
        
    matched_formatted = [m.title() if m not in ['aws', 'sql', 'gcp', 'css', 'html'] else m.upper() for m in matched_skills_list]
        
    return final_score, matched_formatted, missing_with_impact
