import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { CheckCircle2, CircleDot, Loader2, AlertCircle, Sparkles } from 'lucide-react';
import { toast } from '../utils/toast';

export const AIProcessing = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const paperId = searchParams.get('paperId');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  const steps = [
    'AI Processing',
    'Extracting Text',
    'Detecting Research Gaps',
    'Calculating Scores',
    'Generating Recommendations',
    'Final Report'
  ];

  useEffect(() => {
    if (!paperId) {
      navigate('/upload');
      return;
    }

    let apiCompleted = false;
    let visualCompleted = false;
    let analysisData = null;

    // Trigger AI analysis API call
    const triggerAnalysis = async () => {
      try {
        if (paperId === 'demo') {
          // Simulation delay for demo mode
          await new Promise((resolve) => setTimeout(resolve, 8000));
          
          // Generate realistic mock data matching the detailed requirements
          const demoData = {
            success: true,
            summary: "This study introduces an adaptive asynchronous parameter update protocol to optimize gradient distribution flows across decentralized computing nodes. By queueing parameters dynamically, the authors reduce network synchronization barriers and resource starvation, presenting empirical scaling validations under simulated packet-loss conditions.",
            methodology: "The authors deploy a quantitative empirical validation suite mapping performance metrics (ms) across virtual node clusters. They benchmark communication latency under synthetic workloads, measuring CPU constraints, queue delays, and final network accuracy offsets.",
            keyContributions: [
              "Proposes a dynamic queueing parameter updates model, reducing gradient locks by 42%.",
              "Delivers empirical mathematical bounds modeling convergence stability under non-uniform channels.",
              "Releases an open-source benchmarking simulator validating cross-node communication overhead."
            ],
            limitations: [
              "Simulations assume uniform CPU capacities, omitting heterogeneous straggler scenarios.",
              "Experiments are restricted to localized partitions under 64 nodes.",
              "Does not evaluate long-term memory leakage patterns under continuous execution runs."
            ],
            researchGaps: [
              "Algorithmic parameters are unmapped under high multi-tenant namespace isolation barriers.",
              "Bandwidth scaling characteristics are unmeasured in cross-region edge fog integrations."
            ],
            futureWork: [
              "Incorporate reinforcement learning models to adjust socket sizes dynamically based on channel ping.",
              "Benchmark scaling traits on actual public cloud clusters spanning multiple regions."
            ],
            novelProjectIdeas: [
              "Self-Optimizing Transport Interceptors: Dynamic socket adjustments based on realtime variance alerts.",
              "Straggler Mitigation Policies: Dynamic gradient compression mechanisms for slow edge units."
            ],
            keywords: ["Decentralized Systems", "Asynchronous SGD", "Latency Optimization", "Machine Learning"],
            confidence: 96,
            processingTime: "4.8 seconds"
          };
          localStorage.setItem('currentAnalysis', JSON.stringify(demoData));
          analysisData = demoData;
        } else {
          const result = await api.analyze(paperId);
          if (result && result.analysis) {
            const analysisWithMeta = {
              ...result.analysis,
              processingTime: result.processingTime,
              fileName: localStorage.getItem('uploadedFileName') || 'Research_Paper.pdf',
            };
            localStorage.setItem('currentAnalysis', JSON.stringify(analysisWithMeta));
            analysisData = analysisWithMeta;
          } else {
            throw new Error('Analysis response is missing data.');
          }
        }

        apiCompleted = true;
        checkCompletion(analysisData);
      } catch (err) {
        setError(err.message || 'An error occurred during AI analysis. Please try again.');
      }
    };

    triggerAnalysis();

    // Increment steps visually
    const stepInterval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(stepInterval);
          visualCompleted = true;
          checkCompletion(analysisData);
          return prev;
        }
      });
    }, 1500);

    // Progress bar increments
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) {
          const increment = Math.random() * 10 + 3;
          return Math.min(prev + increment, 99);
        }
        return prev;
      });
    }, 300);

    const checkCompletion = (data) => {
      if (apiCompleted && visualCompleted) {
        setProgress(100);
        setTimeout(() => {
          toast.success('AI Analysis Completed Successfully!');
          navigate('/analysis');
        }, 1000);
      }
    };

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, [paperId, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111A2E] text-white overflow-hidden relative font-sans">
      {/* Mesh Glow Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/5 blur-[120px]" />
      </div>

      <main className="w-full max-w-lg p-6 relative z-10">
        {error ? (
          <div className="rounded-3xl p-8 border border-white/5 bg-[#141F3D] shadow-2xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 text-red-400 border border-red-500/20 mb-6">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Analysis Failed</h2>
            <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">{error}</p>
            <button
              onClick={() => navigate('/upload')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-xs font-semibold text-white shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              Back to Upload
            </button>
          </div>
        ) : (
          <div className="rounded-3xl p-8 border border-white/5 bg-[#141F3D] shadow-2xl">
            <div className="text-center mb-8">
              <div className="relative h-16 w-16 mx-auto flex items-center justify-center mb-4">
                <div className="absolute inset-0 rounded-full border border-blue-500/20 bg-blue-500/5 animate-ping duration-1000" />
                <div className="h-10 w-10 rounded-full bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Loader2 className="h-5 w-5 animate-spin" />
                </div>
              </div>
              <h2 className="text-lg font-bold text-white flex items-center justify-center gap-2">
                <Sparkles className="h-4.5 w-4.5 text-blue-400 animate-pulse" />
                AI Analysis Engine
              </h2>
              <p className="text-[11px] text-[#94A3B8] mt-1.5">Gemini is processing your academic manuscript...</p>
            </div>

            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex justify-between text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-2">
                <span>Analysis Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-[#0B1224] h-2 rounded-full overflow-hidden border border-white/5">
                <div
                  className="bg-gradient-to-r from-[#3B82F6] to-[#2563EB] h-full rounded-full transition-all duration-300 shadow-md shadow-blue-500/20"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Animated process steps checklist */}
            <div className="space-y-3.5 border-t border-white/5 pt-6 text-left">
              {steps.map((step, index) => {
                const isCompleted = index < currentStepIndex;
                const isCurrent = index === currentStepIndex;
                return (
                  <div
                    key={index}
                    className={`flex items-center gap-3 text-xs transition-all duration-300 ${
                      isCompleted
                        ? 'text-white'
                        : isCurrent
                        ? 'text-blue-400 font-semibold'
                        : 'text-[#94A3B8]/60'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0" />
                    ) : isCurrent ? (
                      <CircleDot className="h-4 w-4 text-blue-400 animate-pulse shrink-0" />
                    ) : (
                      <div className="h-4 w-4 rounded-full border border-white/10 shrink-0" />
                    )}
                    <span>{step}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AIProcessing;
