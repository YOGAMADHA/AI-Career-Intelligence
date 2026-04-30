import React, { useState, useEffect } from 'react';
import { Route as RoadSign, CheckCircle, Circle } from 'lucide-react';
import axios from 'axios';

export default function LearningRoadmap({ missingSkills = [] }) {
  const [roadmap, setRoadmap] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (missingSkills.length === 0) return;
    
    let isMounted = true;
    const fetchRoadmap = async () => {
      setLoading(true);
      try {
        const res = await axios.post('http://localhost:8000/learning-roadmap', {
          missing_skills: missingSkills.map(m => m.skill)
        });
        if (isMounted) setRoadmap(res.data);
      } catch (e) {
        console.error(e);
      }
      if (isMounted) setLoading(false);
    };

    fetchRoadmap();
    return () => { isMounted = false; };
  }, [missingSkills]);

  if (missingSkills.length === 0) return null;

  return (
    <div className="bg-panel rounded-xl border border-border p-6 mt-6">
      <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2 mb-6">
        <RoadSign className="text-green-400 w-6 h-6" /> Learning Roadmap
      </h3>

      {loading ? (
        <div className="flex gap-2 text-slate-400 items-center text-sm">
           <div className="animate-spin w-4 h-4 border-2 border-primary border-t-transparent rounded-full"></div>
           Generating 4-week roadmap...
        </div>
      ) : (
        <div className="relative border-l-2 border-border ml-3 space-y-6 pb-2 mt-4">
          {roadmap.map((week, idx) => (
            <div key={idx} className="relative pl-6">
              <div className="absolute -left-[11px] top-1 bg-darker rounded-full border-2 border-primary p-0.5">
                 <div className="w-2 h-2 bg-primary rounded-full"></div>
              </div>
              <h4 className="font-bold text-slate-200 text-lg mb-1">Week {week.week}: <span className="text-primary">{week.title}</span></h4>
              <ul className="space-y-2 mt-3">
                {week.tasks.map((task, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-2 text-slate-400 text-sm">
                    <CheckCircle className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
