import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function MatchScore({ score = 0, breakdown = {} }) {
  const data = [
    { name: 'Match', value: score },
    { name: 'Gap', value: 100 - score },
  ];
  const COLORS = ['#6366f1', '#1e293b']; // Primary and transparent/panel
  
  return (
    <div className="bg-panel rounded-xl border border-border p-6 flex flex-col items-center">
      <h3 className="text-xl font-bold text-slate-200 w-full text-left mb-2">Smart Match Score</h3>
      <div className="relative w-48 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              startAngle={90}
              endAngle={-270}
              dataKey="value"
              stroke="none"
              animationBegin={0}
              animationDuration={1500}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className="text-4xl font-bold text-primary">{score}%</span>
          <span className="text-xs text-slate-400 font-medium">Match</span>
        </div>
      </div>
      
      <div className="w-full mt-6 space-y-3">
        {Object.entries(breakdown).map(([key, val]) => (
          <div key={key}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-slate-300">{key}</span>
              <span className="font-semibold text-slate-200">{val}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-500 rounded-full"
                style={{ width: `${val}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
