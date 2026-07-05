import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { api } from '../services/api';
import { toast } from '../utils/toast';
import { 
  Search, 
  Filter, 
  Calendar, 
  BarChart, 
  Eye, 
  Trash2, 
  ShieldAlert, 
  ArrowUpDown, 
  Download,
  History as HistoryIcon
} from 'lucide-react';

export const History = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');
  const [error, setError] = useState('');

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchHistory = async () => {
    try {
      const data = await api.getHistory();
      setHistory(data);
      setFilteredHistory(data);
    } catch (err) {
      setError('Could not load analysis archive history.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    let result = [...history];

    // Search filtering
    if (searchTerm) {
      result = result.filter(item =>
        item.filename?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.paperName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort order
    if (sortBy === 'date-desc') {
      result.sort((a, b) => new Date(b.generatedAt || b.analyzedAt) - new Date(a.generatedAt || a.analyzedAt));
    } else if (sortBy === 'date-asc') {
      result.sort((a, b) => new Date(a.generatedAt || a.analyzedAt) - new Date(b.generatedAt || b.analyzedAt));
    } else if (sortBy === 'conf-desc') {
      result.sort((a, b) => (b.confidenceScore || 0) - (a.confidenceScore || 0));
    } else if (sortBy === 'conf-asc') {
      result.sort((a, b) => (a.confidenceScore || 0) - (b.confidenceScore || 0));
    }

    setFilteredHistory(result);
    setCurrentPage(1); // Reset to page 1 on filter/search
  }, [searchTerm, sortBy, history]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this analysis report?')) return;

    try {
      await api.deleteReport(id);
      setHistory(prev => prev.filter(item => item.id !== id && item.reportId !== id));
      toast.success('Report deleted successfully.');
    } catch (err) {
      toast.error('Delete failed: ' + (err.message || 'Please try again.'));
    }
  };

  const handleDownloadPdf = async (reportId, e) => {
    e.stopPropagation();
    try {
      await api.downloadReport(reportId);
      toast.success('PDF downloaded successfully!');
    } catch (err) {
      toast.error('PDF download failed: ' + (err.message || 'Try again.'));
    }
  };

  // Pagination bounds
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredHistory.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredHistory.length / itemsPerPage);

  return (
    <main className="flex-grow p-8 max-w-5xl mx-auto flex flex-col justify-between text-left">
        
        {/* Header Title block */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white flex items-center gap-3">
            <HistoryIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            Analysis Archive
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Manage and access all your generated research gap reports.
          </p>
        </div>

        {/* Filters panel */}
        <div className="glass-panel rounded-2xl p-5 border border-black/5 dark:border-white/5 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between z-10">
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-450">
              <Search className="h-4.5 w-4.5" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-black/10 bg-white/50 pl-11 pr-4 py-2.5 text-xs transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 dark:border-white/10 dark:bg-slate-950/50"
              placeholder="Search by manuscript filename..."
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-48">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <ArrowUpDown className="h-3.5 w-3.5" />
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-white/50 pl-9 pr-3 py-2.5 text-xs font-semibold text-slate-755 transition-all focus:outline-none dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-300 cursor-pointer"
              >
                <option value="date-desc">Newest First</option>
                <option value="date-asc">Oldest First</option>
                <option value="conf-desc">Highest Confidence</option>
                <option value="conf-asc">Lowest Confidence</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content canvas */}
        {loading ? (
          <div className="flex-grow py-24 text-center text-sm text-slate-500">Retrieving archive history...</div>
        ) : filteredHistory.length === 0 ? (
          <div className="flex-grow flex flex-col justify-center items-center py-12 text-center z-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-650 dark:bg-blue-500/20">
              <Calendar className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-bold text-slate-900 dark:text-white">No Reports Found</h3>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {searchTerm ? 'No results matched your search term.' : 'You have not uploaded any papers for analysis yet.'}
            </p>
          </div>
        ) : (
          
          // Cards grid mapping (Paginated)
          <div className="flex-grow flex flex-col justify-between z-10">
            <div className="grid gap-4 md:grid-cols-2">
              {currentItems.map((item) => {
                const targetId = item.reportId || item.id;
                const displayDate = item.generatedAt || item.analyzedAt;
                const displayName = item.filename || item.paperName || 'Untitled Research Manuscript';
                return (
                  <div
                    key={item.id}
                    onClick={() => navigate(`/report/${targetId}`)}
                    className="group glass-panel rounded-2xl p-6 border border-black/5 dark:border-white/5 hover:border-blue-500/30 hover:shadow-lg transition-all flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                          {displayDate ? new Date(displayDate).toLocaleDateString() : 'N/A'}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded bg-blue-500/10 px-2 py-0.5 text-[10px] font-bold text-blue-650 dark:bg-blue-500/20 dark:text-blue-400">
                          {Math.round((item.confidenceScore || 0.95) * 100)}% Conf
                        </span>
                      </div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
                        {displayName}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between border-t border-black/5 pt-4 mt-6 dark:border-white/5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Research Paper</span>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => handleDelete(targetId, e)}
                          className="h-8 w-8 rounded-lg border border-red-500/15 text-red-500 hover:bg-red-500/10 flex items-center justify-center cursor-pointer transition-colors"
                          title="Delete Report"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={(e) => handleDownloadPdf(targetId, e)}
                          className="h-8 w-8 rounded-lg border border-black/5 bg-white text-slate-650 hover:bg-slate-50 dark:border-white/5 dark:bg-slate-950 dark:text-slate-350 dark:hover:bg-slate-900 flex items-center justify-center cursor-pointer transition-colors"
                          title="Download PDF"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => navigate(`/report/${targetId}`)}
                          className="inline-flex items-center gap-1 rounded-lg border border-black/5 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/5 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 cursor-pointer transition-colors"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Controls Footer */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  className="px-3.5 py-2 rounded-xl border border-black/10 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white text-xs font-bold dark:border-white/10 dark:bg-slate-950 cursor-pointer"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-xs font-bold self-center">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  className="px-3.5 py-2 rounded-xl border border-black/10 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white text-xs font-bold dark:border-white/10 dark:bg-slate-950 cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </main>
  );
};
