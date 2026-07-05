import React from 'react';
import { Download, Upload, Save, Share2, Copy } from 'lucide-react';

export const QuickActionPanel = ({ onDownloadPdf, onNewAnalysis, onSave, onShare, onCopy, isSaved, saving }) => {
  return (
    <div className="glass-panel p-6 rounded-[24px] border border-black/5 dark:border-white/5 hover:border-blue-500/10 transition-all flex flex-col gap-3">
      <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2 select-none">Quick Actions</h4>
      
      <button
        onClick={onSave}
        disabled={isSaved || saving}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 cursor-pointer shadow-sm disabled:opacity-50 transition-all"
      >
        <Save className="h-4 w-4 shrink-0" />
        {isSaved ? 'Report Saved' : saving ? 'Saving...' : 'Save Report'}
      </button>

      <button
        onClick={onDownloadPdf}
        disabled={!isSaved}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white cursor-pointer shadow-md shadow-blue-500/15 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        <Download className="h-4 w-4 shrink-0" />
        Download PDF Report
      </button>

      <button
        onClick={onShare}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 cursor-pointer shadow-sm transition-all"
      >
        <Share2 className="h-4 w-4 shrink-0" />
        Share Link
      </button>

      <button
        onClick={onCopy}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 cursor-pointer shadow-sm transition-all"
      >
        <Copy className="h-4 w-4 shrink-0" />
        Copy Results
      </button>

      <button
        onClick={onNewAnalysis}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 mt-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-900 text-white text-xs font-bold cursor-pointer transition-colors"
      >
        <Upload className="h-4 w-4 shrink-0" />
        Analyze Another Paper
      </button>
    </div>
  );
};
