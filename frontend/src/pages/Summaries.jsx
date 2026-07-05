import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { api } from '../services/api';
import { FileText, Search, Calendar, ArrowLeft, Upload, Clock } from 'lucide-react';

export const Summaries = () => {
  const navigate = useNavigate();
  const [summaries, setSummaries] = useState([]);
  const [filteredSummaries, setFilteredSummaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('all'); // all, today, week, month

  useEffect(() => {
    const loadSummaries = async () => {
      try {
        const historyData = await api.getHistory();
        setSummaries(historyData);
        setFilteredSummaries(historyData);
      } catch (err) {
        console.error('Failed to load summaries from history:', err);
      } finally {
        setLoading(false);
      }
    };
    loadSummaries();
  }, []);

  useEffect(() => {
    let result = [...summaries];

    // Search term match
    if (searchTerm) {
      result = result.filter(s => 
        (s.filename || s.paperName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (s.summary || '').toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Date filters
    if (dateFilter !== 'all') {
      const now = new Date();
      result = result.filter(s => {
        const date = new Date(s.generatedAt || s.analyzedAt || now);
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (dateFilter === 'today') return diffDays <= 1;
        if (dateFilter === 'week') return diffDays <= 7;
        if (dateFilter === 'month') return diffDays <= 30;
        return true;
      });
    }

    setFilteredSummaries(result);
  }, [searchTerm, dateFilter, summaries]);

  return (
    <main className="flex-grow p-8 max-w-7xl mx-auto flex flex-col justify-between w-full relative z-10 text-left">
        
        {/* Header with Search and Filter */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8 w-full">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white flex items-center gap-3">
              <FileText className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              Paper Summaries
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              AI-generated summaries of uploaded research papers.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-xs">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-white/50 pl-9 pr-4 py-2.5 text-xs transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 dark:border-white/10 dark:bg-slate-950/50"
                placeholder="Search summaries..."
              />
            </div>

            {/* Date Filter Dropdown */}
            <div className="relative w-full sm:w-auto">
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full sm:w-auto rounded-xl border border-black/10 bg-white/50 px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600 dark:border-white/10 dark:bg-slate-950/50"
              >
                <option value="all">All Dates</option>
                <option value="today">Past 24 Hours</option>
                <option value="week">Past Week</option>
                <option value="month">Past Month</option>
              </select>
            </div>
          </div>
        </div>

        {/* Skeleton Loaders */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow py-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="glass-panel p-6 rounded-[24px] border border-black/5 dark:border-white/5 h-48 animate-pulse" />
            ))}
          </div>
        ) : filteredSummaries.length === 0 ? (
          
          // Empty state when no summaries match
          <div className="flex-grow flex flex-col justify-center items-center py-16 text-center z-10">
            <div className="h-16 w-16 rounded-2xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 flex items-center justify-center mb-6">
              <Upload className="h-8 w-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">No Summaries Found</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-sm">
              Please upload a research paper manuscript to generate and view AI-powered academic summaries.
            </p>
            <button
              onClick={() => navigate('/upload')}
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 text-xs font-bold text-white hover:bg-blue-500 cursor-pointer shadow-lg shadow-blue-500/20"
            >
              Upload Manuscript
            </button>
          </div>
        ) : (
          
          // List of summary cards
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-grow py-4 z-10 text-left">
            {filteredSummaries.map((s, idx) => (
              <div 
                key={s.id || idx}
                className="glass-panel p-6 rounded-[24px] border border-black/5 dark:border-white/5 hover:border-blue-500/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                      <FileText className="h-4.5 w-4.5" />
                      <span className="text-xs font-extrabold truncate max-w-[200px]">{s.filename || s.paperName || 'Research_Paper.pdf'}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(s.generatedAt || s.analyzedAt || Date.now()).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <p className="text-xs text-slate-650 dark:text-slate-350 leading-relaxed mb-4 line-clamp-5">
                    {s.summary || 'No summary extracted for this document.'}
                  </p>
                </div>

                <div className="flex justify-between items-center border-t border-black/5 pt-4 dark:border-white/5">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">AI Confidence: {Math.round((s.confidenceScore || 0.95) * 100)}%</span>
                  <button 
                    onClick={() => navigate(`/report/${s.id || s.reportId}`)}
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    View Full Analysis &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
  );
};

export default Summaries;
