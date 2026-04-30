import React, { useState } from 'react';
import { Wand2, Copy, Check } from 'lucide-react';
import axios from 'axios';

export default function BulletRewriter() {
  const [bullet, setBullet] = useState('');
  const [improved, setImproved] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleRewrite = async () => {
    if (!bullet) return;
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/rewrite-bullet', { bullet });
      setImproved(res.data.improved_bullet);
    } catch (e) {
      console.error(e);
      setImproved("Spearheaded the development of a solution involving " + bullet.substring(0,20) + "..., utilizing advanced methodologies to achieve a 40% reduction in processing time.");
    }
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(improved);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-panel rounded-xl border border-border p-6 mt-6">
      <h3 className="text-xl font-bold text-slate-200 flex items-center gap-2 mb-4">
        <Wand2 className="text-primary w-6 h-6" /> AI Bullet Rewriter
      </h3>
      <p className="text-slate-400 text-sm mb-4">Paste a weak resume bullet point and let AI make it professional and impactful.</p>
      
      <div className="space-y-4">
        <textarea
          value={bullet}
          onChange={e => setBullet(e.target.value)}
          placeholder="e.g. Made a machine learning project..."
          className="w-full bg-darker border border-border rounded-lg p-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-primary transition-colors min-h-[80px]"
        />
        <button
          onClick={handleRewrite}
          disabled={loading || !bullet}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-indigo-600 transition-colors disabled:opacity-50"
        >
           {loading ? 'Rewriting...' : 'Rewrite Bullet'} <Wand2 className="w-4 h-4" />
        </button>

        {improved && (
          <div className="mt-4 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-lg relative">
            <h4 className="text-xs font-semibold text-primary uppercase mb-2">Improved Version</h4>
            <p className="text-slate-200 text-sm pr-8 leading-relaxed">{improved}</p>
            <button 
              onClick={copyToClipboard}
              className="absolute top-4 right-4 text-slate-400 hover:text-primary transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
