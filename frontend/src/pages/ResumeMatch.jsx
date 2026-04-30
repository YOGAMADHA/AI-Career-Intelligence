import React, { useState } from 'react';
import axios from 'axios';
import { Upload, FileText, CheckCircle2 } from 'lucide-react';
import MatchScore from '../MatchScore';
import SkillGap from '../SkillGap';
import CareerSimulator from '../CareerSimulator';
import ProjectRecommendations from '../ProjectRecommendations';
import BulletRewriter from '../BulletRewriter';
import LearningRoadmap from '../LearningRoadmap';

export default function ResumeMatch() {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState('');
  const [loading, setLoading] = useState(false);
  const [matchData, setMatchData] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!file || !jobDesc) {
      setError("Please provide both a resume and a job description.");
      return;
    }
    setError('');
    setLoading(true);

    try {
      // 1. Upload Resume
      const formData = new FormData();
      formData.append('file', file);
      const resResume = await axios.post('http://localhost:8000/upload-resume', formData);
      const resumeId = resResume.data.id;

      // 2. Analyze Job
      const resJob = await axios.post('http://localhost:8000/analyze-job', { job_description: jobDesc });
      const jobId = resJob.data.job_id;

      // 3. Match Score
      const matchForm = new FormData();
      matchForm.append('resume_id', resumeId);
      matchForm.append('job_id', jobId);
      const resMatch = await axios.post('http://localhost:8000/match-score', matchForm);

      setMatchData(resMatch.data);
    } catch (err) {
      console.error(err);
      setError("An error occurred during analysis. Ensure the FastAPI backend is running on port 8000.");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <h2 className="text-3xl font-bold mb-4 border-b border-border pb-3 inline-block">Resume Intelligence Analysis</h2>
      
      {!matchData ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-panel p-6 rounded-xl border border-border flex flex-col items-center justify-center min-h-[300px] shadow-lg relative overflow-hidden group">
             <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
            <h3 className="text-lg font-semibold mb-4 text-slate-200">1. Upload Resume</h3>
            <label className="w-full flex-1 border-2 border-dashed border-border hover:border-primary transition-colors cursor-pointer rounded-xl flex flex-col items-center justify-center p-6 text-slate-400 bg-darker/50 group-hover:bg-darker">
              {file ? (
                <>
                  <CheckCircle2 className="w-12 h-12 text-primary mb-3" />
                  <span className="font-semibold text-slate-200">{file.name}</span>
                </>
              ) : (
                <>
                  <Upload className="w-12 h-12 text-primary mb-3" />
                  <span>Click or drag and drop</span>
                  <span className="text-xs mt-1">PDF or DOCX max 10MB</span>
                </>
              )}
              <input type="file" accept=".pdf,.docx" className="hidden" onChange={handleFileChange} />
            </label>
          </div>

          <div className="bg-panel p-6 rounded-xl border border-border flex flex-col min-h-[300px] shadow-lg relative overflow-hidden group">
             <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none text-right"></div>
             <h3 className="text-lg font-semibold mb-4 text-slate-200">2. Paste Job Description</h3>
             <textarea 
               value={jobDesc}
               onChange={(e) => setJobDesc(e.target.value)}
               placeholder="Paste the target job description here..."
               className="w-full flex-1 bg-darker border border-border rounded-xl p-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-primary transition-colors resize-none z-10"
             ></textarea>
          </div>

          <div className="md:col-span-2 flex justify-center mt-4">
            <div className="text-center w-full max-w-md">
              {error && <p className="text-red-400 mb-3 bg-red-400/10 p-2 rounded border border-red-400/20">{error}</p>}
              <button 
                onClick={handleAnalyze}
                disabled={loading || !file || !jobDesc}
                className="w-full py-4 bg-primary text-white font-bold text-lg rounded-xl hover:bg-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_20px_0_rgba(99,102,241,0.4)] flex items-center justify-center"
              >
                {loading ? (
                  <span className="flex items-center gap-3">
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div> 
                    Generating Smart Match...
                  </span>
                ) : "Analyze Profile against Job"}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
           <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-200">Analysis Results</h2>
              <button 
                onClick={() => setMatchData(null)}
                className="px-4 py-2 bg-darker border border-border font-medium rounded-lg hover:border-slate-400 text-slate-300 transition-colors text-sm"
                >
                Analyze Another
              </button>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-1">
                <MatchScore score={matchData.match_score} breakdown={matchData.score_breakdown} />
              </div>
              <div className="col-span-2">
                <SkillGap matched={matchData.matched_skills} missing={matchData.missing_skills} />
              </div>
           </div>

           <CareerSimulator currentScore={matchData.match_score} missingSkills={matchData.missing_skills} />
           <LearningRoadmap missingSkills={matchData.missing_skills} />
           <ProjectRecommendations missingSkills={matchData.missing_skills} />
           <BulletRewriter />
        </div>
      )}
    </div>
  );
}
