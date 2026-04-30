import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function SkillGap({ matched = [], missing = [] }) {
  return (
    <div className="bg-panel rounded-xl border border-border p-6">
      <h3 className="text-xl font-bold text-slate-200 mb-6">Skill Gap Intelligence</h3>
      
      <div className="mb-6">
        <h4 className="text-sm font-semibold tracking-wider text-slate-400 uppercase mb-3">Matched Skills</h4>
        <div className="flex flex-wrap gap-2">
          {matched.map(skill => (
            <span key={skill} className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-sm font-medium">
              {skill}
            </span>
          ))}
          {matched.length === 0 && <p className="text-slate-500 text-sm">No matched skills</p>}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold tracking-wider text-slate-400 uppercase mb-3">Missing High-Impact Skills</h4>
        <div className="space-y-3">
          {missing.map(m => (
            <div key={m.skill} className="flex justify-between items-center p-3 bg-darker rounded-lg border border-border/50">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-orange-500/10 text-orange-400 flex items-center justify-center font-bold text-xs">
                  {m.skill.charAt(0).toUpperCase()}
                 </div>
                 <span className="font-medium text-slate-200">{m.skill}</span>
              </div>
              <div className="flex items-center text-green-400 bg-green-400/10 px-2 py-1 rounded text-sm font-semibold">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                +{m.impact}%
              </div>
            </div>
          ))}
          {missing.length === 0 && <p className="text-slate-500 text-sm">No missing skills detected</p>}
        </div>
      </div>
    </div>
  );
}
