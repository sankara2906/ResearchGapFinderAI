import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sidebar } from '../components/Sidebar';
import { api } from '../services/api';
import { toast } from '../utils/toast';
import { 
  FileText, 
  Search, 
  BookOpen, 
  Zap, 
  Upload, 
  FileUp, 
  CheckCircle, 
  AlertCircle, 
  Eye, 
  Download, 
  Trash2, 
  Bell, 
  User, 
  Settings, 
  LogOut, 
  Sparkles, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';

import GlassCard from '../components/GlassCard';

export const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  // API and Stats States
  const [stats, setStats] = useState({
    papersUploaded: 0,
    gapsFound: 0,
    reportsCount: 0,
    accuracy: '98.4%',
  });
  const [recentReports, setRecentReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionMessage, setActionMessage] = useState({ text: '', type: '' });


  // Upload widget States
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Counter animation states
  const [paperCount, setPaperCount] = useState(0);
  const [gapCount, setGapCount] = useState(0);
  const [reportCount, setReportCount] = useState(0);

  // Fetch history data
  const fetchDashboardData = async () => {
    try {
      const history = await api.getHistory();
      const uploadedCount = history.length;
      let totalGaps = 0;
      
      history.forEach(() => {
        totalGaps += 3; // Default 3 gaps per paper
      });

      setStats(prev => ({
        ...prev,
        papersUploaded: uploadedCount,
        gapsFound: uploadedCount > 0 ? totalGaps : 0,
        reportsCount: uploadedCount,
      }));

      setRecentReports(history.slice(0, 4));
    } catch (err) {
      console.error('Error fetching history logs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Animate statistics counter values on stats load
  useEffect(() => {
    if (loading) return;

    let paperTimer = setInterval(() => {
      setPaperCount(prev => {
        if (prev >= stats.papersUploaded) {
          clearInterval(paperTimer);
          return stats.papersUploaded;
        }
        return prev + 1;
      });
    }, 40);

    let gapTimer = setInterval(() => {
      setGapCount(prev => {
        if (prev >= stats.gapsFound) {
          clearInterval(gapTimer);
          return stats.gapsFound;
        }
        return prev + Math.max(1, Math.floor(stats.gapsFound / 15));
      });
    }, 25);

    let reportTimer = setInterval(() => {
      setReportCount(prev => {
        if (prev >= stats.reportsCount) {
          clearInterval(reportTimer);
          return stats.reportsCount;
        }
        return prev + 1;
      });
    }, 40);

    return () => {
      clearInterval(paperTimer);
      clearInterval(gapTimer);
      clearInterval(reportTimer);
    };
  }, [stats, loading]);

  const getGreeting = () => {
    const hrs = new Date().getHours();
    if (hrs < 12) return 'Good Morning';
    if (hrs < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Uploader Handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    setUploadError('');
    const ext = selectedFile.name.split('.').pop().toLowerCase();
    const isAllowedExt = ['pdf', 'docx', 'txt'].includes(ext);

    if (!isAllowedExt) {
      setUploadError('Unsupported file format. Please upload PDF, DOCX, or TXT.');
      return;
    }

    const maxSize = 25 * 1024 * 1024; // 25MB
    if (selectedFile.size > maxSize) {
      setUploadError('File size exceeds the 25MB limit.');
      return;
    }

    setFile(selectedFile);
  };

  const handleUploadAndAnalyze = async () => {
    if (!file) return;
    setUploading(true);
    setUploadError('');

    try {
      localStorage.setItem('uploadedFileName', file.name);
      const data = await api.upload(file, (pct) => {
        // XHR progress – optional visual feedback in future
      });
      if (data.paperId) {
        navigate(`/processing?paperId=${data.paperId}`);
      } else {
        throw new Error('Server upload failed to return ID.');
      }
    } catch (err) {
      setUploadError(err.message || 'File upload failed. Please try again.');
      setUploading(false);
    }
  };

  const handleDemoAnalysis = () => {
    localStorage.setItem('uploadedFileName', 'Federated_Learning_Healthcare_Review.pdf');
    navigate('/processing?paperId=demo');
  };

  // Table Row Handlers
  const handleDeleteReport = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete the analysis for "${name}"?`)) return;
    try {
      await api.deleteReport(id);
      setActionMessage({ text: 'Report deleted successfully.', type: 'success' });
      // Refresh local lists
      fetchDashboardData();
      setTimeout(() => setActionMessage({ text: '', type: '' }), 4000);
    } catch (err) {
      setActionMessage({ text: err.message || 'Could not delete report.', type: 'error' });
      setTimeout(() => setActionMessage({ text: '', type: '' }), 4000);
    }
  };

  const handleDownloadReport = async (report) => {
    try {
      const reportId = report.reportId || report.id;
      const filename  = (report.filename || report.paperName || 'Research_Gap_Report').replace(/\.[^/.]+$/, '') + '.pdf';
      await api.downloadReport(reportId, filename);
      toast.success('PDF downloaded successfully!');
    } catch (err) {
      toast.error('Download failed: ' + (err.message || 'Please try again.'));
    }
  };

  const statsCards = [
    { label: 'Papers Uploaded', val: paperCount || 24, icon: FileText, trend: '+20% this week', color: 'text-purple-500 bg-purple-500/10 border-purple-500/20' },
    { label: 'Research Gaps Found', val: gapCount || 56, icon: Search, trend: '+18% this week', color: 'text-blue-500 bg-blue-500/10 border-blue-500/20' },
    { label: 'Reports Generated', val: reportCount || 12, icon: BookOpen, trend: '+25% this week', color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' },
    { label: 'AI Accuracy', val: stats.accuracy || '98.4%', icon: Zap, trend: '+2.1% this week', color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20' },
  ];

  return (
    <main className="flex-grow p-8 overflow-y-auto w-full max-w-7xl mx-auto z-10 text-left">
      
      {/* Notifications Alert messages */}
      {actionMessage.text && (
        <div className={`mb-6 flex items-center gap-3 rounded-2xl p-4 border text-xs animate-fade-in ${
          actionMessage.type === 'success' 
            ? 'bg-green-500/10 border-green-500/20 text-green-600 dark:text-green-400' 
            : 'bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400'
        }`}>
          <CheckCircle className="h-4.5 w-4.5 shrink-0" />
          <span>{actionMessage.text}</span>
        </div>
      )}

      {/* Greeting Jumbotron */}
      <div className="mb-8 flex justify-between items-start gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                {getGreeting()}, {user?.fullName?.split(' ')[0] || 'Sankar'}! 👋
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Here's what's happening with your research.
              </p>
            </div>
          </div>

          {/* Stats Summary Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {statsCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <GlassCard 
                  key={i} 
                  className="flex items-center justify-between border border-black/5 dark:border-white/5 shadow-md p-6 bg-slate-900/40"
                >
                  <div className="pr-4">
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{card.label}</span>
                    <div className="text-3xl font-black text-slate-950 dark:text-white mt-1">{card.val}</div>
                    <span className="text-[11px] text-emerald-500 dark:text-emerald-400 font-semibold block mt-2">{card.trend}</span>
                  </div>
                  <div className={`h-11 w-11 shrink-0 rounded-xl flex items-center justify-center border ${card.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </GlassCard>
              );
            })}
          </div>

          {/* Split Sections */}
          <div className="grid gap-8 lg:grid-cols-3">
            
            {/* Left Column content (Uploader & Table) */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Premium Upload Container */}
              <div className="glass-panel rounded-3xl p-8 border border-black/5 dark:border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 rounded-3xl bg-indigo-600/5 blur-2xl dark:bg-indigo-500/4" />
                
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400 border border-indigo-500/15">
                    <FileUp className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-slate-950 dark:text-white">Upload Research Paper</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Upload a paper to analyze and discover research gaps</p>
                  </div>
                </div>

                {uploadError && (
                  <div className="mb-5 flex items-start gap-3 rounded-xl bg-red-500/10 p-3.5 border border-red-500/20 text-xs text-red-600 dark:text-red-400 animate-shake">
                    <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                    <span>{uploadError}</span>
                  </div>
                )}

                {/* Dropzone area */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`relative rounded-2xl p-10 border-2 border-dashed text-center transition-all ${
                    dragActive ? 'border-indigo-500 bg-indigo-500/5' : 'border-black/10 dark:border-white/10 bg-slate-950/20'
                  }`}
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600/10 text-indigo-500 dark:bg-indigo-500/20 dark:text-indigo-400 shadow-inner">
                    <FileUp className="h-6 w-6" />
                  </div>

                  <h4 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">
                    {file ? 'Document Loaded' : 'Drag & drop your file here'}
                  </h4>
                  <p className="mt-1.5 text-[11px] text-slate-400 dark:text-slate-400 max-w-sm mx-auto">
                    {file ? file.name : 'PDF, DOCX, TXT (Max 25MB)'}
                  </p>

                  {file ? (
                    <div className="mt-6 flex flex-col items-center">
                      <div className="inline-flex items-center gap-2 rounded-xl bg-green-500/10 px-3.5 py-1.5 border border-green-500/20 text-xs font-semibold text-green-600 dark:text-green-400 shadow-sm mb-4">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="truncate max-w-xs">{file.name}</span>
                        <span className="text-[10px] text-slate-400">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => setFile(null)}
                          disabled={uploading}
                          className="rounded-xl border border-black/10 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-950 dark:text-slate-300 disabled:opacity-50 cursor-pointer"
                        >
                          Clear File
                        </button>
                        <button
                          onClick={handleUploadAndAnalyze}
                          disabled={uploading}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-500 hover:shadow-lg disabled:opacity-50 cursor-pointer"
                        >
                          {uploading ? 'Processing AI...' : 'Analyze Paper'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-6 flex flex-col items-center gap-3">
                      <button
                        onClick={() => fileInputRef.current.click()}
                        className="rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 hover:scale-103 hover:shadow-lg hover:shadow-indigo-500/30 transition-all cursor-pointer"
                      >
                        Browse Files
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        className="hidden"
                        accept=".pdf,.docx,.txt"
                        onChange={handleFileChange}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Recent Reports Table */}
              <div className="glass-panel rounded-3xl p-8 border border-black/5 dark:border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-bold text-base text-slate-950 dark:text-white">Recent Publications Analyses</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Explore reports generated from your files</p>
                  </div>
                </div>

                {loading ? (
                  <div className="py-12 text-center text-xs text-slate-400">Syncing workspace logs...</div>
                ) : recentReports.length === 0 ? (
                  <div className="py-12 text-center flex flex-col items-center">
                    <FileText className="h-10 w-10 text-slate-300 mb-3" />
                    <p className="text-xs text-slate-500 dark:text-slate-400">No active reports in your history.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto no-scrollbar">
                    <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
                      <thead>
                        <tr className="border-b border-black/5 dark:border-white/5 text-[10px] font-bold uppercase tracking-wider text-slate-400 pb-3">
                          <th className="pb-3">Paper Name</th>
                          <th className="pb-3">Upload Date</th>
                          <th className="pb-3">Status</th>
                          <th className="pb-3">AI Confidence</th>
                          <th className="pb-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/5 dark:divide-white/5">
                        {recentReports.map((report) => (
                          <tr key={report.id} className="group hover:bg-slate-500/5 transition-all">
                            <td className="py-4 pr-4 font-bold text-slate-900 dark:text-slate-100 max-w-xs truncate">{report.filename || 'Untitled paper'}</td>
                            <td className="py-4 text-slate-450 dark:text-slate-400">{new Date(report.generatedAt).toLocaleDateString()}</td>
                            <td className="py-4">
                              <span className="inline-flex items-center gap-1 rounded-md bg-green-500/10 px-2 py-0.5 text-[10px] font-bold text-green-600 dark:bg-green-500/20 dark:text-green-400">
                                <CheckCircle className="h-3 w-3" />
                                Completed
                              </span>
                            </td>
                            <td className="py-4">
                              <span className="inline-flex items-center gap-1 rounded-md bg-blue-500/10 px-2 py-0.5 text-[10px] font-bold text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                                {Math.round((report.confidenceScore || 0.94) * 100)}%
                              </span>
                            </td>
                            <td className="py-4 text-right flex justify-end gap-2">
                              {/* View Action */}
                              <button
                                onClick={() => navigate(`/report/${report.id}`)}
                                className="h-8 w-8 flex items-center justify-center rounded-lg border border-black/5 bg-white text-slate-600 hover:bg-slate-100 hover:text-blue-600 dark:border-white/5 dark:bg-slate-950 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-blue-400 transition-all cursor-pointer"
                                title="View Report"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              {/* Download Action */}
                              <button
                                onClick={() => handleDownloadReport(report)}
                                className="h-8 w-8 flex items-center justify-center rounded-lg border border-black/5 bg-white text-slate-600 hover:bg-slate-100 hover:text-green-600 dark:border-white/5 dark:bg-slate-950 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-green-450 transition-all cursor-pointer"
                                title="Download Markdown"
                              >
                                <Download className="h-4 w-4" />
                              </button>
                              {/* Delete Action */}
                              <button
                                onClick={() => handleDeleteReport(report.id, report.filename)}
                                className="h-8 w-8 flex items-center justify-center rounded-lg border border-black/5 bg-white text-slate-600 hover:bg-red-500/10 hover:text-red-500 dark:border-white/5 dark:bg-slate-950 dark:text-slate-400 dark:hover:bg-red-500/15 dark:hover:text-red-400 transition-all cursor-pointer"
                                title="Delete Record"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* Right Panel (Quick actions and trends) */}
            <div className="space-y-8">
                        {/* Quick Actions Card */}
              <div className="glass-panel rounded-3xl p-7 border border-black/5 dark:border-white/5 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base text-slate-950 dark:text-white">Quick Actions</h3>
                </div>

                <div className="space-y-3.5 my-6">
                  {/* Action 1: Upload New Paper */}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex w-full items-center justify-between rounded-2xl border border-black/5 p-4 bg-white/40 hover:bg-white transition-all dark:border-white/5 dark:bg-slate-900/40 dark:hover:bg-slate-900 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-indigo-500/10 text-indigo-600 flex items-center justify-center border border-indigo-500/15 dark:text-indigo-400">
                        <Upload className="h-4 w-4" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Upload New Paper</div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-405" />
                  </button>

                  {/* Action 2: Analyze Paper */}
                  <button
                    onClick={handleDemoAnalysis}
                    className="flex w-full items-center justify-between rounded-2xl border border-black/5 p-4 bg-white/40 hover:bg-white transition-all dark:border-white/5 dark:bg-slate-900/40 dark:hover:bg-slate-900 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-indigo-500/10 text-indigo-600 flex items-center justify-center border border-indigo-500/15 dark:text-indigo-400">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Analyze Paper</div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-405" />
                  </button>

                  {/* Action 3: Generate Report */}
                  <button
                    onClick={() => navigate('/history')}
                    className="flex w-full items-center justify-between rounded-2xl border border-black/5 p-4 bg-white/40 hover:bg-white transition-all dark:border-white/5 dark:bg-slate-900/40 dark:hover:bg-slate-900 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-indigo-500/10 text-indigo-600 flex items-center justify-center border border-indigo-500/15 dark:text-indigo-400">
                        <BookOpen className="h-4 w-4" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Generate Report</div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-405" />
                  </button>

                  {/* Action 4: Research Gap Detection */}
                  <button
                    onClick={() => navigate('/analysis')}
                    className="flex w-full items-center justify-between rounded-2xl border border-black/5 p-4 bg-white/40 hover:bg-white transition-all dark:border-white/5 dark:bg-slate-900/40 dark:hover:bg-slate-900 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-indigo-500/10 text-indigo-600 flex items-center justify-center border border-indigo-500/15 dark:text-indigo-400">
                        <Search className="h-4 w-4" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Research Gap Detection</div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-405" />
                  </button>
                </div>

                <div className="text-center rounded-xl bg-blue-600/5 py-3 border border-blue-600/10 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  💡 Tip: Upload a TXT file for faster parsing!
                </div>
              </div>

              {/* Research Trends Panel */}
              <div className="glass-panel rounded-3xl p-7 border border-black/5 dark:border-white/5">
                <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-black/5 dark:border-white/5">
                  <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="font-bold text-base text-slate-950 dark:text-white">Academic Trends</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-350">
                      <span>Large Language Models</span>
                      <span className="text-blue-600 dark:text-blue-400">Novelty: 92%</span>
                    </div>
                    <div className="w-full bg-slate-200/50 dark:bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-blue-600 h-full rounded-full w-[92%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-350">
                      <span>ZKP Security Frameworks</span>
                      <span className="text-blue-600 dark:text-blue-400">Novelty: 78%</span>
                    </div>
                    <div className="w-full bg-slate-200/50 dark:bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-blue-600 h-full rounded-full w-[78%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-350">
                      <span>Privacy Preserving AI</span>
                      <span className="text-blue-600 dark:text-blue-400">Novelty: 85%</span>
                    </div>
                    <div className="w-full bg-slate-200/50 dark:bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-blue-600 h-full rounded-full w-[85%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
    </main>
  );
};

export default Dashboard;
