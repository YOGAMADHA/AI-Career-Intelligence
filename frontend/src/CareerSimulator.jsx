import React, { useState } from 'react';
import { Target, TrendingUp } from 'lucide-react';

export default function CareerSimulator({ currentScore = 68, missingSkills = [] }) {
  const [selectedSkills, setSelectedSkills] = useState([]);

  const handleToggle = (skill) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const simulatedScore = Math.min(
    currentScore + selectedSkills.reduce((sum, skill) => {
      const match = missingSkills.find(m => m.skill === skill);
      return sum + (match ? match.impact : 5);
    }, 0), 99
  );

  return (
    <div className="bg-panel rounded-xl border border-border p-6 mt-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2">
          <TrendingUp className="text-primary w-6 h-6" /> Career Growth Simulator
        </h3>
        <div className="px-4 py-1.5 bg-darker rounded-full border border-border flex items-center gap-2">
          <span className="text-sm text-slate-400">Current</span>
          <span className="font-bold text-slate-200">{currentScore}%</span>
          <span className="text-slate-500">→</span>
          <span className="text-sm text-slate-400">Projected</span>
          <span className="font-bold text-green-400">{simulatedScore}%</span>
        </div>
      </div>

      <p className="text-slate-400 text-sm mb-4">Select skills you plan to learn to see your potential match score improve.</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {missingSkills.map(m => (
          <button
            key={m.skill}
            onClick={() => handleToggle(m.skill)}
            className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
              selectedSkills.includes(m.skill)
                ? 'bg-primary/20 border-primary text-primary shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                : 'bg-darker border-border/50 text-slate-300 hover:border-slate-500'
            }`}
          >
            <span className="font-medium text-sm">{m.skill}</span>
            <span className="text-xs font-semibold px-2 py-1 rounded bg-dark border border-border/50">
              +{m.impact}%
            </span>
          </button>
        ))}
        {missingSkills.length === 0 && <p className="text-slate-500 text-sm italic col-span-2">No missing skills detected. You're a perfect match!</p>}
      </div>
    </div>
  );
}
