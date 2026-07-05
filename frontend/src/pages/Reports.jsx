import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { api } from '../services/api';
import { toast } from '../utils/toast';
import { BookOpen, Search, Eye, Download, Trash2, Calendar, FileText } from 'lucide-react';

export const Reports = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchReports = async () => {
    try {
      const data = await api.getHistory();
      setReports(data);
      setFilteredReports(data);
    } catch (err) {
      console.error('Failed to load reports archive:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      setFilteredReports(reports.filter(r => 
        (r.filename || r.paperName || '').toLowerCase().includes(searchTerm.toLowerCase())
      ));
    } else {
      setFilteredReports(reports);
    }
  }, [searchTerm, reports]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this research gap report?')) return;
    try {
      await api.deleteReport(id);
      setReports(prev => prev.filter(r => r.id !== id && r.reportId !== id));
      toast.success('Report deleted successfully.');
    } catch (err) {
      toast.error('Failed to delete report: ' + (err.message || 'Please try again.'));
    }
  };

  const handleDownloadPdf = async (reportId, filename, e) => {
    e.stopPropagation();
    try {
      await api.downloadReport(reportId, filename || 'Research_Gap_Report.pdf');
      toast.success('PDF downloaded successfully!');
    } catch (err) {
      toast.error('Download failed: ' + (err.message || 'Please try again.'));
    }
  };

  return (
    <main className="flex-grow p-8 max-w-7xl mx-auto flex flex-col justify-between w-full relative z-10 text-left">
        
        {/* Header and Search */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8 w-full">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              Saved Reports
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Access and download all your compiled research synthesis files.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-black/10 bg-white/50 pl-9 pr-4 py-2.5 text-xs transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 dark:border-white/10 dark:bg-slate-950/50"
              placeholder="Search reports by filename..."
            />
          </div>
        </div>

        {/* List Grid or Empty State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-grow py-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="glass-panel p-6 rounded-[24px] border border-black/5 dark:border-white/5 h-44 animate-pulse" />
            ))}
          </div>
        ) : filteredReports.length === 0 ? (
          <div className="flex-grow flex flex-col justify-center items-center py-16 text-center z-10">
            <div className="h-16 w-16 rounded-2xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 flex items-center justify-center mb-6">
              <BookOpen className="h-8 w-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">No Reports Found</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-sm">
              Generate gap analysis reports in the dashboard to access compiled PDF files.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-grow py-4 z-10 text-left">
            {filteredReports.map((r, idx) => (
              <div 
                key={r.id || idx}
                className="glass-panel p-5 rounded-[24px] border border-black/5 dark:border-white/5 hover:border-blue-500/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 flex items-center justify-center font-bold">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="truncate">
                      <h3 className="text-xs font-extrabold text-slate-900 dark:text-white truncate">{r.filename || r.paperName || 'Research_Report.pdf'}</h3>
                      <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(r.generatedAt || r.analyzedAt || Date.now()).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal line-clamp-3">
                    {r.summary || 'Summary findings extraction complete. Research gaps detected.'}
                  </p>
                </div>

                <div className="flex justify-between items-center border-t border-black/5 pt-4 dark:border-white/5 mt-4">
                  <span className="text-[9px] uppercase font-black tracking-wider text-slate-450">Confidence: {Math.round((r.confidenceScore || 0.95) * 100)}%</span>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => navigate(`/report/${r.id || r.reportId}`)}
                      className="p-2 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 text-blue-600 dark:bg-blue-500/10 dark:hover:bg-blue-500/20 dark:text-blue-400 transition-colors cursor-pointer"
                      title="View Report"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={(e) => handleDownloadPdf(r.id || r.reportId, r.filename || 'Research_Gap_Report.pdf', e)}
                      className="p-2 rounded-lg bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-600 dark:bg-indigo-500/10 dark:hover:bg-indigo-500/20 dark:text-indigo-400 transition-colors cursor-pointer"
                      title="Download PDF"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={(e) => handleDelete(r.id || r.reportId, e)}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-colors cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
  );
};

export default Reports;
