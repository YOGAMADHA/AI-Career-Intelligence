import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Briefcase, Building, MapPin } from 'lucide-react';

export default function JobRecommendations() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const res = await axios.get('http://localhost:8000/jobs');
        if (isMounted) setJobs(res.data);
      } catch (e) {
        console.error(e);
      }
      if (isMounted) setLoading(false);
    };

    fetchJobs();
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-end border-b border-border pb-3">
        <div>
          <h2 className="text-3xl font-bold text-slate-200 mb-2">Job Recommendation Engine</h2>
          <p className="text-slate-400">Roles perfectly suited for your parsed skill profile</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-48">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {jobs.map((job) => (
             <div key={job.id} className="bg-panel border border-border rounded-xl p-6 hover:border-primary/50 transition-all group shadow-lg">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-200 group-hover:text-primary transition-colors">{job.title}</h3>
                    <div className="flex items-center gap-4 text-slate-400 mt-2 text-sm">
                      <span className="flex items-center gap-1"><Building className="w-4 h-4" /> {job.company}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Remote / Global</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-2xl font-bold text-green-400">{job.match_percentage}%</span>
                    <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Match</span>
                  </div>
                </div>

                <div className="mt-4">
                  <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.required_skills.map((skill) => (
                      <span key={skill} className="px-2 py-1 bg-darker border border-border rounded text-xs text-slate-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <a 
                  href={job.url || "#"} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full mt-6 py-2 block text-center bg-darker border border-border text-slate-300 font-medium rounded-lg hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer"
                >
                  Apply Now
                </a>
             </div>
          ))}
          {jobs.length === 0 && <p className="text-slate-500">No jobs found. Start by uploading a resume in the Resume Match tab.</p>}
        </div>
      )}
    </div>
  );
}
