import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { api } from '../services/api';
import { toast } from '../utils/toast';
import { 
  FileUp, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  RefreshCw, 
  ShieldCheck, 
  BookOpen, 
  Sparkles,
  ArrowRight,
  HelpCircle,
  Lock
} from 'lucide-react';

export const UploadPaper = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // File states
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Upload/Processing states
  const [processing, setProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [uploadPercent, setUploadPercent] = useState(0);

  const processingSteps = [
    { label: 'Uploading Document...', key: 'upload' },
    { label: 'Reading Document...', key: 'read' },
    { label: 'Extracting Content...', key: 'extract' },
    { label: 'Detecting Sections...', key: 'sections' },
    { label: 'Preparing AI Analysis...', key: 'prepare' }
  ];

  // Drag & Drop handlers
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
    setError('');
    setSuccess(false);

    const ext = selectedFile.name.split('.').pop().toLowerCase();
    const isAllowedExt = ['pdf', 'docx', 'txt'].includes(ext);

    if (!isAllowedExt) {
      showError('Unsupported file format. Please upload PDF, DOCX, or TXT.');
      return;
    }

    const maxSize = 25 * 1024 * 1024; // 25MB
    if (selectedFile.size > maxSize) {
      showError('File size exceeds the 25MB limit.');
      return;
    }

    setFile(selectedFile);
    setSuccess(true);
  };

  const showError = (msg) => {
    setError(msg);
    // Clear error automatically after 5s
    setTimeout(() => setError(''), 5000);
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setProcessing(true);
    setError('');
    setCurrentStep(0);
    setUploadPercent(0);

    try {
      localStorage.setItem('uploadedFileName', file.name);
      // 1. Upload with real XHR progress
      const uploadData = await api.upload(file, (pct) => {
        setUploadPercent(pct);
        if (pct >= 100) setCurrentStep(1);
      });

      if (!uploadData.paperId) {
        throw new Error('Server did not return a paper ID.');
      }

      // 2. Simulate sequential text extraction steps visually
      setTimeout(() => setCurrentStep(2), 1200);
      setTimeout(() => setCurrentStep(3), 2450);
      setTimeout(() => setCurrentStep(4), 3700);
      setTimeout(() => setCurrentStep(5), 4900);

      // 3. Trigger Gemini Analysis — navigate to processing page which calls analyze
      setTimeout(() => {
        navigate(`/processing?paperId=${uploadData.paperId}`);
      }, 1500);

    } catch (err) {
      setError(err.message || 'Analysis processing failed. Please try again.');
      toast.error(err.message || 'Upload or analysis failed. Please try again.');
      setProcessing(false);
    }
  };

  // Helper values
  const getFileSizeString = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getPagesEstimate = () => {
    if (!file) return 0;
    return Math.ceil(file.size / 65000) || 1;
  };

  const buildBlocksString = () => {
    const barsCount = Math.floor((uploadPercent / 100) * 16);
    return '█'.repeat(barsCount) + '░'.repeat(16 - barsCount);
  };

  return (
    <main className="flex-grow p-8 overflow-y-auto w-full max-w-7xl mx-auto flex flex-col justify-between text-left">
        
        {/* Page Title & Subtitle */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            Upload Research Paper
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-3xl leading-relaxed">
            Upload your research paper and let AI analyze it to generate summaries, research gaps, methodology, limitations, key contributions, future work, and novel research ideas.
          </p>
        </div>

        {/* Workspace container */}
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-8 my-auto w-full">
          
          {/* Centered Glass Uploader Workspace (900px wide, 520px high) */}
          <div className="w-full max-w-[900px] h-[520px] glass-panel rounded-[28px] border border-black/5 dark:border-white/5 relative overflow-hidden flex flex-col justify-between p-8 shadow-2xl shadow-blue-500/5 transition-all">
            <div className="absolute inset-0 bg-blue-600/2 blur-3xl pointer-events-none" />
            
            {/* Error animations */}
            {error && (
              <div className="absolute top-6 left-6 right-6 z-20 flex items-start gap-3 rounded-2xl bg-red-500/10 p-4 border border-red-500/20 text-xs text-red-600 dark:text-red-400 animate-shake">
                <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Success animations */}
            {success && !file && (
              <div className="absolute top-6 left-6 right-6 z-20 flex items-start gap-3 rounded-2xl bg-green-500/10 p-4 border border-green-500/20 text-xs text-green-600 dark:text-green-400 animate-fade-in">
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-green-500" />
                <span>Document cleared successfully.</span>
              </div>
            )}

            {/* State 1: Active Processing Steps UI */}
            {processing ? (
              <div className="flex-grow flex flex-col justify-center items-center py-8 z-10">
                <div className="text-center mb-8">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent mx-auto dark:border-blue-400 mb-4" />
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">AI Engine Processing</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Reading manuscript structure and computing gaps...</p>
                </div>

                {/* Progress ASCII Block indicator */}
                <div className="w-full max-w-sm mb-8 text-center font-mono">
                  <div className="text-xs text-slate-400 uppercase tracking-widest mb-2 font-semibold">
                    Uploading: {uploadPercent}%
                  </div>
                  <div className="text-blue-600 dark:text-blue-400 text-lg leading-none tracking-wide">
                    {buildBlocksString()}
                  </div>
                </div>

                {/* Processing Checklist */}
                <div className="w-full max-w-xs space-y-3.5 pt-6 border-t border-black/5 dark:border-white/5">
                  {processingSteps.map((step, idx) => {
                    const isCompleted = idx < currentStep;
                    const isCurrent = idx === currentStep;
                    return (
                      <div 
                        key={idx}
                        className={`flex items-center gap-3.5 text-xs transition-all duration-300 ${
                          isCompleted ? 'text-slate-800 dark:text-slate-200' : isCurrent ? 'text-blue-600 font-bold dark:text-blue-400' : 'text-slate-400'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="h-4.5 w-4.5 text-green-500 shrink-0" />
                        ) : isCurrent ? (
                          <div className="h-4.5 w-4.5 rounded-full border-2 border-blue-600 border-t-transparent animate-spin shrink-0 dark:border-blue-400" />
                        ) : (
                          <div className="h-4.5 w-4.5 rounded-full border border-slate-350 dark:border-slate-800 shrink-0" />
                        )}
                        <span>{idx === 0 && isCurrent ? 'Uploading Document...' : isCompleted ? `✔ ${step.label.replace('...', '')} Complete` : step.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : file ? (
              
              // State 2: Document Loaded & Preview Mode
              <div className="flex-grow flex flex-col justify-center items-center py-6 z-10">
                <div className="w-full max-w-md rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6 text-left relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-24 w-24 bg-blue-600/5 blur-2xl rounded-full" />
                  
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div className="min-w-0 flex-grow">
                      <div className="text-sm font-bold text-slate-900 dark:text-white truncate pr-6">{file.name}</div>
                      
                      <div className="grid grid-cols-2 gap-y-1.5 mt-3 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                        <div>Size: <span className="text-slate-800 dark:text-slate-200">{getFileSizeString(file.size)}</span></div>
                        <div>Pages: <span className="text-slate-800 dark:text-slate-200">{getPagesEstimate()} Pages</span></div>
                        <div>Type: <span className="text-slate-805 dark:text-slate-200 uppercase">{file.name.split('.').pop()}</span></div>
                        <div>Status: <span className="text-green-600 dark:text-green-400 font-bold">Ready to analyze</span></div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-black/5 dark:border-white/5">
                    <button
                      onClick={() => setFile(null)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-white/40 px-3.5 py-2 text-xs font-bold text-red-500 hover:bg-red-500/5 transition-all dark:border-white/10 dark:bg-slate-950/40 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                    <button
                      onClick={() => fileInputRef.current.click()}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-white/40 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-350 cursor-pointer"
                    >
                      <RefreshCw className="h-4 w-4" />
                      Replace File
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              
              // State 3: Active Drag & Drop zone
              <div 
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current.click()}
                className={`flex-grow flex flex-col justify-center items-center border-2 border-dashed rounded-[20px] transition-all duration-300 cursor-pointer ${
                  dragActive 
                    ? 'border-blue-500 bg-blue-500/5 scale-102 shadow-xl shadow-blue-500/5' 
                    : 'border-black/10 hover:border-blue-500/30 hover:bg-blue-600/2 dark:border-white/10 dark:hover:border-blue-500/20'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileChange}
                />

                {/* Animated Drag Icon */}
                <div className={`h-16 w-16 rounded-2xl flex items-center justify-center transition-all bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 ${
                  dragActive ? 'animate-bounce scale-110 shadow-lg' : ''
                }`}>
                  <FileUp className="h-8 w-8" />
                </div>

                <h3 className="mt-6 text-base font-bold text-slate-950 dark:text-white">
                  Drag & Drop your Research Paper
                </h3>
                <p className="mt-1 text-xs text-slate-450 dark:text-slate-400">
                  or click to browse your computer
                </p>
                <div className="mt-6 text-[10px] text-slate-400 flex gap-4 font-semibold uppercase tracking-wider">
                  <span>✓ PDF</span>
                  <span>✓ DOCX</span>
                  <span>✓ TXT</span>
                  <span>• Max 25MB</span>
                </div>
              </div>
            )}

            {/* Bottom: Action bar & supported sources */}
            <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 z-10">
              {/* Journal badges */}
              <div className="text-left">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Supported Publication Formats</span>
                <div className="flex flex-wrap gap-2 text-[10px] font-bold text-slate-500 dark:text-slate-450">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-black/5 dark:border-white/5">IEEE</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-black/5 dark:border-white/5">Springer</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-black/5 dark:border-white/5">arXiv</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-black/5 dark:border-white/5">Nature</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-black/5 dark:border-white/5">Elsevier</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-black/5 dark:border-white/5">ACM</span>
                </div>
              </div>

              {/* Action trigger button */}
              <button
                onClick={handleAnalyze}
                disabled={!file || processing}
                className="group relative overflow-hidden inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:scale-102 active:scale-98 disabled:opacity-50 disabled:scale-100 cursor-pointer"
              >
                {/* Shine Sweep animation */}
                <div className="absolute inset-0 w-[50%] h-full bg-white/20 skew-x-[-25deg] -translate-x-[150%] group-hover:translate-x-[250%] transition-transform duration-1000 ease-out" />
                
                {processing ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Extracting...</span>
                  </>
                ) : (
                  <>
                    <span>Analyze Paper</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </div>

          </div>

          {/* RIGHT SIDE PANEL: Tips, Limits & Privacy (Width: 320px) */}
          <div className="w-full max-w-[320px] h-[520px] flex flex-col justify-between p-6 glass-panel rounded-[28px] border border-black/5 dark:border-white/5 shrink-0 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-600/1 blur-3xl pointer-events-none" />
            
            {/* Quick Tips */}
            <div>
              <div className="flex items-center gap-2.5 mb-4 pb-2 border-b border-black/5 dark:border-white/5">
                <HelpCircle className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold text-sm text-slate-950 dark:text-white">Workspace Tips</h3>
              </div>
              <ul className="space-y-3 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  <span>Ensure your PDF is not password encrypted or write-protected.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  <span>Ideal for manuscripts with abstracts, sections, and bibliography references.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  <span>You can also upload plain text files containing study extracts.</span>
                </li>
              </ul>
            </div>

            {/* Privacy notice */}
            <div className="rounded-2xl bg-blue-500/5 p-4 border border-blue-500/10 dark:bg-blue-500/10 dark:border-blue-500/20 text-left">
              <div className="flex items-center gap-2.5 mb-2 text-blue-600 dark:text-blue-400">
                <Lock className="h-4.5 w-4.5 shrink-0" />
                <span className="text-[11px] font-bold uppercase tracking-wider">Privacy Notice</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                Your files are securely processed and never shared. Uploads are strictly stored under your encrypted user folder logs.
              </p>
            </div>

          </div>

        </div>
    </main>
  );
};
