import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { api } from '../services/api';
import { toast } from '../utils/toast';
import { ArrowLeft, Download, Share2, RefreshCw, Award, Percent, ClipboardCheck, AlertTriangle, Lightbulb } from 'lucide-react';

export const AnalysisReport = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('summary');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const data = await api.getReport(id);
        setReport(data);
      } catch (err) {
        setError(err.message || 'Failed to load report');
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [id]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Report link copied to clipboard!');
  };

  const handleDownloadPDF = async () => {
    try {
      const filename = (report?.filename || 'Research_Gap_Report') + '.pdf';
      await api.downloadReport(id, filename);
      toast.success('PDF downloaded successfully!');
    } catch (err) {
      toast.error('PDF download failed: ' + (err.message || 'Please try again.'));
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
        <Sidebar />
        <main className="flex-grow flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent dark:border-blue-400"></div>
        </main>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
        <Sidebar />
        <main className="flex-grow flex flex-col items-center justify-center p-8">
          <div className="rounded-2xl bg-red-500/10 p-6 border border-red-500/20 text-center max-w-sm">
            <h2 className="text-lg font-bold text-red-600 dark:text-red-400">Error Loading Report</h2>
            <p className="text-xs text-slate-500 mt-2">{error || 'Report not found.'}</p>
            <button onClick={() => navigate('/dashboard')} className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white">
              Back to Dashboard
            </button>
          </div>
        </main>
      </div>
    );
  }

  const confidencePercentage = Math.round((report.confidenceScore || 0.94) * 100);
  const qualityPercentage = Math.round((report.qualityScore || 0.85) * 100);

  const tabs = [
    { id: 'summary', label: 'AI Summary', icon: ClipboardCheck },
    { id: 'methodology', label: 'Methodology', icon: Award },
    { id: 'limitations', label: 'Limitations', icon: AlertTriangle },
    { id: 'gaps', label: 'Research Gaps', icon: Percent },
    { id: 'novelty', label: 'Novel Ideas', icon: Lightbulb },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300 print:bg-white print:text-black">
      <div className="bg-mesh-glow print:hidden" />
      <div className="dot-grid print:hidden" />
      
      <div className="print:hidden">
        <Sidebar />
      </div>

      <main className="flex-grow p-8 max-w-5xl mx-auto overflow-y-auto print:p-0 print:max-w-none print:w-full">
        {/* Navigation / Actions bar */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 print:hidden">
          <button
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-black/10 bg-white/50 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-300 cursor-pointer"
            >
              <Share2 className="h-4 w-4" />
              {copied ? 'Link Copied!' : 'Share Link'}
            </button>
            <button
              onClick={handleDownloadPDF}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-black/10 bg-white/50 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-300 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </button>
            <button
              onClick={() => navigate('/upload')}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-500 cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" />
              Analyze Another
            </button>
          </div>
        </div>

        {/* Paper Information Header */}
        <div className="glass-panel rounded-3xl p-8 border border-black/5 dark:border-white/5 mb-8 print:border-none print:shadow-none print:bg-transparent">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase">AI Generated Synthesis Report</span>
              <h2 className="text-2xl font-extrabold text-slate-950 dark:text-white mt-1">{report.filename || 'Untitled Research Manuscript'}</h2>
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-2">
                <span>Date: {new Date(report.generatedAt).toLocaleDateString()}</span>
                <span>•</span>
                <span>Type: Research Paper</span>
              </div>
            </div>

            {/* Score circle badges */}
            <div className="flex gap-4">
              <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 text-center dark:border-blue-500/30">
                <div className="text-[10px] font-bold text-slate-400 uppercase">AI Confidence</div>
                <div className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 mt-1">{confidencePercentage}%</div>
              </div>
              <div className="rounded-2xl border border-teal-500/20 bg-teal-500/5 px-4 py-3 text-center dark:border-teal-500/30">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Novelty score</div>
                <div className="text-2xl font-extrabold text-teal-600 dark:text-teal-400 mt-1">{qualityPercentage}%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Print only title section */}
        <div className="hidden print:block mb-8">
          <h1 className="text-3xl font-bold">Research Gap Finder AI - Synthesis Report</h1>
          <p className="text-sm text-gray-600 mt-2">Generated for: {report.filename}</p>
        </div>

        {/* Report Content Panels */}
        <div className="grid gap-8 lg:grid-cols-4 print:block">
          
          {/* Tab Navigation */}
          <div className="space-y-1.5 print:hidden">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Tab View Panel */}
          <div className="lg:col-span-3 glass-panel rounded-3xl p-8 border border-black/5 dark:border-white/5 print:border-none print:shadow-none print:bg-transparent print:p-0">
            {/* AI Summary Tab */}
            {(activeTab === 'summary' || window.matchMedia('print').matches) && (
              <div className={activeTab !== 'summary' ? 'hidden print:block' : ''}>
                <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-4 border-b border-black/5 pb-2 dark:border-white/5 print:text-black">
                  AI Summary
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 print:text-black whitespace-pre-wrap">
                  {report.summary || 'Summary could not be generated.'}
                </p>
                
                <h4 className="font-bold text-sm text-slate-950 dark:text-white mt-8 mb-3 print:text-black">Key Contributions</h4>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 print:text-black whitespace-pre-wrap">
                  {report.keyContributions || 'Key contributions could not be identified.'}
                </p>
              </div>
            )}

            {/* Methodology Tab */}
            {(activeTab === 'methodology' || window.matchMedia('print').matches) && (
              <div className={activeTab !== 'methodology' ? 'hidden print:block print:mt-10' : ''}>
                <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-4 border-b border-black/5 pb-2 dark:border-white/5 print:text-black">
                  Research Methodology
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 print:text-black whitespace-pre-wrap">
                  {report.methodology || 'Methodology extraction not available.'}
                </p>
              </div>
            )}

            {/* Limitations Tab */}
            {(activeTab === 'limitations' || window.matchMedia('print').matches) && (
              <div className={activeTab !== 'limitations' ? 'hidden print:block print:mt-10' : ''}>
                <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-4 border-b border-black/5 pb-2 dark:border-white/5 print:text-black">
                  Limitations & Weaknesses
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 print:text-black whitespace-pre-wrap">
                  {report.limitations || 'No limitations detected.'}
                </p>
              </div>
            )}

            {/* Research Gaps Tab */}
            {(activeTab === 'gaps' || window.matchMedia('print').matches) && (
              <div className={activeTab !== 'gaps' ? 'hidden print:block print:mt-10' : ''}>
                <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-4 border-b border-black/5 pb-2 dark:border-white/5 print:text-black">
                  Literature & Research Gaps
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 print:text-black whitespace-pre-wrap">
                  {report.researchGaps || 'No research gaps identified.'}
                </p>

                <h4 className="font-bold text-sm text-slate-950 dark:text-white mt-8 mb-3 print:text-black">Future Research Directions</h4>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 print:text-black whitespace-pre-wrap">
                  {report.futureWork || 'No future directions available.'}
                </p>
              </div>
            )}

            {/* Novel Ideas Tab */}
            {(activeTab === 'novelty' || window.matchMedia('print').matches) && (
              <div className={activeTab !== 'novelty' ? 'hidden print:block print:mt-10' : ''}>
                <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-4 border-b border-black/5 pb-2 dark:border-white/5 print:text-black">
                  Novel Research Ideas
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 print:text-black whitespace-pre-wrap">
                  {report.novelResearchIdeas || 'No novel ideas suggested.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
