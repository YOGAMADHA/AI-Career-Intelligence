import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Briefcase, FileText, PieChart, Sparkles, Settings } from 'lucide-react';
import DashboardPage from './pages/Dashboard';
import ResumeMatch from './pages/ResumeMatch';
import JobRecommendations from './pages/JobRecommendations';

function Navigation() {
  const location = useLocation();
  const navItems = [
    { name: 'Dashboard', path: '/', icon: PieChart },
    { name: 'Resume Match', path: '/resume', icon: FileText },
    { name: 'Latest Jobs', path: '/jobs', icon: Briefcase },
  ];

  return (
    <nav className="flex-1 px-4 space-y-2 text-slate-300 font-medium mt-4">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
              isActive ? 'text-primary bg-primary/10 border border-primary/20' : 'hover:bg-panel hover:text-white'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-slate-400'}`} /> {item.name}
          </Link>
        );
      })}
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className={`flex h-screen overflow-hidden dark bg-darker text-slate-200`}>
        {/* Sidebar */}
        <aside className="w-64 bg-dark border-r border-border hidden md:flex flex-col relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl pointer-events-none"></div>
          <div className="p-6">
            <h1 className="text-xl font-bold font-mono py-2 text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" /> AI Career Intel
            </h1>
          </div>
          <Navigation />
          <div className="p-4 border-t border-border">
            <button className="flex items-center gap-3 p-3 rounded-lg w-full hover:bg-panel text-slate-400 transition-colors">
              <Settings className="w-5 h-5" /> Settings
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col bg-darker overflow-hidden w-full relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none mix-blend-overlay"></div>
          <header className="h-16 flex items-center px-6 border-b border-border bg-dark/50 backdrop-blur sticky top-0 z-10 lg:hidden">
             <h1 className="text-xl font-bold text-primary flex items-center gap-2">
              <Sparkles className="w-5 h-5" /> AI Career Intel
            </h1>
          </header>
          <main className="p-6 md:p-10 flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/resume" element={<ResumeMatch />} />
              <Route path="/jobs" element={<JobRecommendations />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
