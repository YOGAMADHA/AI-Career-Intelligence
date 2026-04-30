import React, { useState, useEffect } from 'react';
import { Lightbulb, ExternalLink } from 'lucide-react';
import axios from 'axios';

export default function ProjectRecommendations({ missingSkills = [] }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (missingSkills.length === 0) {
      setProjects([]);
      return;
    }
    
    let isMounted = true;
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const res = await axios.post('http://localhost:8000/recommend-projects', {
          missing_skills: missingSkills.map(m => m.skill)
        });
        if (isMounted) setProjects(res.data);
      } catch (e) {
        console.error(e);
      }
      if (isMounted) setLoading(false);
    };

    fetchProjects();
    return () => { isMounted = false; };
  }, [missingSkills]);

  return (
    <div className="bg-panel rounded-xl border border-border p-6 mt-6">
      <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2 mb-6">
        <Lightbulb className="text-yellow-400 w-6 h-6" /> Project Recommendations
      </h3>

      {loading ? (
        <div className="flex gap-2 text-slate-400 items-center text-sm">
          <div className="animate-spin w-4 h-4 border-2 border-primary border-t-transparent rounded-full"></div>
          Analyzing skills...
        </div>
      ) : projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((proj, i) => (
            <div key={i} className="p-4 bg-darker rounded-lg border border-border/50 hover:border-primary/50 transition-colors group cursor-pointer">
              <h4 className="font-semibold text-slate-200 mb-2 group-hover:text-primary transition-colors flex justify-between items-start">
                  {proj.title}
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-primary" />
              </h4>
              <p className="text-sm text-slate-400 mb-3">{proj.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-xs px-2 py-1 bg-dark rounded border border-border text-slate-300">{proj.difficulty}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">Upload a resume and job description to get tailored project ideas based on your skill gaps.</p>
      )}
    </div>
  );
}
