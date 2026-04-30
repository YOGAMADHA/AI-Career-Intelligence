import React from 'react';
import { Target, TrendingUp, Users, Award } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold mb-4 border-b border-border pb-2 inline-block">Career Intelligence Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-panel rounded-xl border border-border flex flex-col justify-center shadow-sm">
           <div className="flex items-center gap-3 mb-2 text-slate-400">
             <Target className="w-5 h-5 text-indigo-400" />
             <span className="font-semibold text-sm">Resumes Analyzed</span>
           </div>
           <span className="text-3xl font-bold text-slate-200">1</span>
        </div>
        <div className="p-5 bg-panel rounded-xl border border-border flex flex-col justify-center shadow-sm">
           <div className="flex items-center gap-3 mb-2 text-slate-400">
             <TrendingUp className="w-5 h-5 text-green-400" />
             <span className="font-semibold text-sm">Avg. Match Score</span>
           </div>
           <span className="text-3xl font-bold text-slate-200">72%</span>
        </div>
        <div className="p-5 bg-panel rounded-xl border border-border flex flex-col justify-center shadow-sm">
           <div className="flex items-center gap-3 mb-2 text-slate-400">
             <Users className="w-5 h-5 text-blue-400" />
             <span className="font-semibold text-sm">Market Position</span>
           </div>
           <span className="text-3xl font-bold text-slate-200">Top 15%</span>
        </div>
        <div className="p-5 bg-panel rounded-xl border border-border flex flex-col justify-center shadow-sm">
           <div className="flex items-center gap-3 mb-2 text-slate-400">
             <Award className="w-5 h-5 text-yellow-400" />
             <span className="font-semibold text-sm">Skill Gaps Filled</span>
           </div>
           <span className="text-3xl font-bold text-slate-200">4</span>
        </div>
      </div>

      <div className="p-6 bg-panel rounded-xl border border-border mt-2 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-10 -mt-10 blur-2xl pointer-events-none"></div>
        <h3 className="text-xl font-bold mb-3 text-slate-200">Welcome to your Professional HQ</h3>
        <p className="text-slate-400 leading-relaxed max-w-3xl">
          Begin by navigating to the <strong className="text-primary font-semibold">Resume Match</strong> tool in the sidebar. Simply upload your latest CV and paste a target job description. Our AI will perform deep semantic analysis, extract critical industry keywords, and calculate your exact competitiveness for the role. We'll also provide an actionable roadmap to close your skill gaps.
        </p>
      </div>
    </div>
  );
}
