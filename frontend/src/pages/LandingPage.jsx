import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Brain, FileText, Target, AlertTriangle, Rocket, Search, Lightbulb, ArrowRight, ShieldCheck, Zap, Database, Upload, BookOpen, Quote, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Brain3D from '../components/Brain3D';
import { motion, useInView, AnimatePresence, animate } from 'framer-motion';

// Custom Animated Counter Sub-component
const Counter = ({ target, prefix = "", suffix = "", isFloat = false }) => {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, target, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => {
          setValue(latest);
        }
      });
      return () => controls.stop();
    }
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {isFloat ? value.toFixed(1) : Math.round(value).toLocaleString()}
      {suffix}
    </span>
  );
};

export const LandingPage = () => {
  const [hoveredNode, setHoveredNode] = useState(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev === 2 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: 'Papers Analyzed', val: '142,500+' },
    { label: 'Gaps Identified', val: '640,000+' },
    { label: 'Processing Speed', val: '< 15s' },
    { label: 'AI Accuracy', val: '98.4%' },
  ];

  const features = [
    { title: 'Academic Summaries', desc: 'Synthesize papers down to their core arguments, hypotheses, and scope instantly.', icon: FileText, color: 'blue' },
    { title: 'Methodology Extractor', desc: 'Deconstruct experimental setups, workflows, dataset specifications, and mathematical pipelines.', icon: Brain, color: 'teal' },
    { title: 'Gap Discoverer', desc: 'Pinpoint specific literature gaps, contradictions, and unexplored design avenues.', icon: Search, color: 'indigo' },
  ];

  const nodes = [
    { id: 0, title: 'AI Summary', badge: '📄 AI SUMMARY', desc: 'Generate concise summaries of uploaded research papers.', badgeColor: 'bg-blue-500/10 text-blue-600 border-blue-500/20', icon: FileText, side: 'left', wrapperClass: 'absolute left-[calc(50%-580px)] top-[calc(50%-320px)]' },
    { id: 1, title: 'Key Contributions', badge: '🎯 KEY CONTRIBUTIONS', desc: 'Identify the main contributions and innovations of the paper.', badgeColor: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20', icon: Target, side: 'right', wrapperClass: 'absolute left-[calc(50%+220px)] top-[calc(50%-320px)]' },
    { id: 2, title: 'Research Gaps', badge: '🔍 RESEARCH GAPS', desc: 'Discover unexplored opportunities. Confidence: 96%', badgeColor: 'bg-blue-500/10 text-blue-600 border-blue-500/20', icon: Search, side: 'left', wrapperClass: 'absolute left-[calc(50%-640px)] top-[calc(50%-80px)]' },
    { id: 3, title: 'Methodology', badge: '🧠 METHODOLOGY', desc: 'Extract research methods, algorithms, datasets, and workflow.', badgeColor: 'bg-teal-500/10 text-teal-600 border-teal-500/20', icon: Brain, side: 'right', wrapperClass: 'absolute left-[calc(50%+280px)] top-[calc(50%-80px)]' },
    { id: 4, title: 'Future Work', badge: '🚀 FUTURE WORK', desc: 'Generate AI-powered future research directions.', badgeColor: 'bg-pink-500/10 text-pink-600 border-pink-500/20', icon: Rocket, side: 'left', wrapperClass: 'absolute left-[calc(50%-580px)] top-[calc(50%+160px)]' },
    { id: 5, title: 'Limitations', badge: '⚠️ LIMITATIONS', desc: 'Detect research limitations, assumptions, and missing areas.', badgeColor: 'bg-pink-500/10 text-pink-600 border-pink-500/20', icon: AlertTriangle, side: 'right', wrapperClass: 'absolute left-[calc(50%+220px)] top-[calc(50%+160px)]' }
  ];

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-900 dark:text-slate-100">
      <div className="bg-mesh-glow" />
      <div className="dot-grid" />
      
      <Navbar />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 min-h-[calc(100vh-72px)] flex flex-col justify-center pb-12 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-left flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-4 py-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 mb-6">
              <Sparkles className="h-3.5 w-3.5 text-purple-500" />
              <span>✨ Built for the Future of Academic Research</span>
            </div>
            
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-slate-900 dark:text-white leading-[1.15]">
              Discover Research Gaps <br />
              <span className="bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 bg-clip-text text-transparent">
                with AI-Powered Intelligence
              </span>
            </h1>
            
            <p className="mt-6 text-lg text-slate-650 dark:text-slate-400 leading-relaxed max-w-xl">
              Upload your research papers and uncover hidden gaps, generate insights, and stay ahead in your field.
            </p>
            
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/dashboard"
                className="group flex items-center gap-2 rounded-full bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:shadow-xl hover:shadow-indigo-500/35 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                Get Started
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#ecosystem"
                className="rounded-full border border-slate-200 bg-white/80 backdrop-blur-sm px-7 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 dark:border-white/10 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 hover:-translate-y-0.5 active:translate-y-0"
              >
                Explore Ecosystem
              </a>
            </div>
          </motion.div>

          {/* Right Column: 3D Visualization */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative w-full aspect-square max-w-[480px] lg:max-w-none flex items-center justify-center rounded-3xl bg-slate-950/5 dark:bg-slate-950/40 border border-slate-200/50 dark:border-white/5 backdrop-blur-md p-6 overflow-visible"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(99,102,241,0.15)_0%,_transparent_70%)] blur-2xl pointer-events-none" />
            <Brain3D />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center mt-12 animate-bounce">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 dark:text-slate-500">Scroll to explore</span>
          <ArrowRight className="h-4 w-4 rotate-90 text-indigo-500 mt-2" />
        </div>
      </section>

      {/* SECTION 2: Animated Statistics */}
      <section className="relative py-24 border-y border-white/5 bg-slate-950/20 backdrop-blur-md">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(99,102,241,0.05)_0%,_transparent_70%)] pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { target: 142500, suffix: "+", label: "Papers Analysed", color: "from-purple-500/10 via-indigo-500/5 to-transparent" },
              { target: 640000, suffix: "+", label: "Research Gaps Found", color: "from-blue-500/10 via-indigo-500/5 to-transparent" },
              { target: 15, prefix: "< ", suffix: "s", label: "Processing Time", color: "from-teal-500/10 via-indigo-500/5 to-transparent" },
              { target: 98.4, suffix: "%", isFloat: true, label: "AI Accuracy", color: "from-pink-500/10 via-indigo-500/5 to-transparent" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br ${stat.color} p-8 text-center shadow-lg backdrop-blur-md hover:border-indigo-500/30 transition-all`}
              >
                <div className="absolute inset-0 bg-indigo-500/2 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="text-4xl font-extrabold text-white tracking-tight">
                  <Counter target={stat.target} prefix={stat.prefix} suffix={stat.suffix} isFloat={stat.isFloat} />
                </div>
                <div className="mt-2 text-sm text-slate-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Research Gap Finder AI Ecosystem */}
      <section id="ecosystem" className="relative min-h-[900px] lg:min-h-[1100px] flex flex-col items-center justify-center overflow-hidden py-24">
        <div className="mx-auto max-w-5xl text-center px-6 mb-16 shrink-0 z-10">
          <div className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
            ✨ AI-POWERED RESEARCH INTELLIGENCE
          </div>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Research Gap Finder <span className="gradient-text-blue">AI Ecosystem</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-slate-500 dark:text-slate-400">
            Our AI engine analyses research papers and extracts valuable insights.
          </p>
        </div>

        {/* Desktop Hexagon Layout */}
        <div className="hidden lg:block relative w-[1600px] h-[1000px] origin-center scale-[0.62] xl:scale-[0.75] 2xl:scale-100 -my-[180px] xl:-my-[100px] 2xl:my-0 transition-transform duration-300 shrink-0">
          
          {/* Central AI Core */}
          <div className="absolute left-[calc(50%-160px)] top-[calc(50%-160px)] z-10 flex h-[320px] w-[320px] flex-col items-center justify-center rounded-full border border-blue-500/20 bg-white/80 p-8 text-center shadow-2xl shadow-blue-500/10 backdrop-blur-xl animate-pulse duration-[8000ms] dark:bg-slate-950/80">
            <div className="absolute inset-0 rounded-full bg-blue-600/5 blur-2xl dark:bg-blue-500/10" />
            <span className="text-[10px] font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase">AI Research Engine</span>
            <h3 className="mt-3 font-heading text-2xl font-black text-slate-950 dark:text-white leading-tight">Research Gap<br />Finder AI</h3>
            <span className="mt-2 text-xs font-medium text-blue-600/80 dark:text-blue-400/80">Analyze • Detect • Innovate</span>
            <span className="mt-5 text-[9px] font-semibold text-slate-400 uppercase tracking-wider">Powered by Google Gemini</span>
          </div>

          {/* SVG Connector Paths */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1600 1000">
            <defs>
              <linearGradient id="glow-grad-0" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="rgba(37, 99, 235, 0.1)" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
              <linearGradient id="glow-grad-1" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(37, 99, 235, 0.1)" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
              <linearGradient id="glow-grad-2" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="rgba(37, 99, 235, 0.1)" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
              <linearGradient id="glow-grad-3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(37, 99, 235, 0.1)" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
              <linearGradient id="glow-grad-4" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(37, 99, 235, 0.1)" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
              <linearGradient id="glow-grad-5" x1="100%" y1="50%" x2="0%" y2="50%">
                <stop offset="0%" stopColor="rgba(37, 99, 235, 0.1)" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
            </defs>

            {/* Base connections */}
            <path className="stroke-slate-200 dark:stroke-slate-800 fill-none stroke-2 opacity-50" d="M800,500 C680,420 620,340 580,260" />
            <path className="stroke-slate-200 dark:stroke-slate-800 fill-none stroke-2 opacity-50" d="M800,500 C920,420 980,340 1020,260" />
            <path className="stroke-slate-200 dark:stroke-slate-800 fill-none stroke-2 opacity-50" d="M800,500 L520,500" />
            <path className="stroke-slate-200 dark:stroke-slate-800 fill-none stroke-2 opacity-50" d="M800,500 L1080,500" />
            <path className="stroke-slate-200 dark:stroke-slate-800 fill-none stroke-2 opacity-50" d="M800,500 C680,580 620,660 580,740" />
            <path className="stroke-slate-200 dark:stroke-slate-800 fill-none stroke-2 opacity-50" d="M800,500 C920,580 980,660 1020,740" />

            {/* Hover Active glow connections */}
            {hoveredNode !== null && (
              <>
                {hoveredNode === 0 && <path className="stroke-blue-500 fill-none stroke-[3px] filter drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] [stroke-dasharray:10,5] [animation:dash_0_6s_infinite_linear]" d="M800,500 C680,420 620,340 580,260" />}
                {hoveredNode === 1 && <path className="stroke-blue-500 fill-none stroke-[3px] filter drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] [stroke-dasharray:10,5] [animation:dash_0_6s_infinite_linear]" d="M800,500 C920,420 980,340 1020,260" />}
                {hoveredNode === 2 && <path className="stroke-blue-500 fill-none stroke-[3px] filter drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] [stroke-dasharray:10,5] [animation:dash_0_6s_infinite_linear]" d="M800,500 L520,500" />}
                {hoveredNode === 3 && <path className="stroke-blue-500 fill-none stroke-[3px] filter drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] [stroke-dasharray:10,5] [animation:dash_0_6s_infinite_linear]" d="M800,500 L1080,500" />}
                {hoveredNode === 4 && <path className="stroke-blue-500 fill-none stroke-[3px] filter drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] [stroke-dasharray:10,5] [animation:dash_0_6s_infinite_linear]" d="M800,500 C680,580 620,660 580,740" />}
                {hoveredNode === 5 && <path className="stroke-blue-500 fill-none stroke-[3px] filter drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] [stroke-dasharray:10,5] [animation:dash_0_6s_infinite_linear]" d="M800,500 C920,580 980,660 1020,740" />}
              </>
            )}
          </svg>

          {/* Symmetrical 6 Nodes */}
          {nodes.map((node, i) => {
            const Icon = node.icon;
            const isHovered = hoveredNode === node.id;
            const isLeft = node.side === 'left';
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`${node.wrapperClass} z-20 w-[360px] h-[160px] transition-all duration-300 ${isHovered ? 'scale-104 -translate-y-1' : ''}`}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                {/* Connector lines inside wrapper to anchors */}
                {isLeft ? (
                  <div className={`absolute right-[0px] top-[79px] h-0.5 w-[20px] bg-blue-600 dark:bg-blue-500/40 ${isHovered ? 'bg-teal-500' : ''}`} />
                ) : (
                  <div className={`absolute left-[0px] top-[79px] h-0.5 w-[20px] bg-blue-600 dark:bg-blue-500/40 ${isHovered ? 'bg-teal-500' : ''}`} />
                )}

                {/* Anchor Points */}
                <div className={`absolute h-4.5 w-4.5 rounded-full bg-blue-600 flex items-center justify-center transition-all ${
                  isLeft ? 'right-[0px] top-[70px]' : 'left-[0px] top-[70px]'
                } ${isHovered ? 'bg-teal-400 scale-120' : ''}`}>
                  <div className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                </div>

                {/* Glass Card content */}
                <div className={`h-full w-[340px] rounded-3xl border border-black/5 bg-white/70 p-7 text-left shadow-lg backdrop-blur-xl transition-all duration-300 dark:border-white/5 dark:bg-slate-950/70 ${
                  isLeft ? 'mr-[20px]' : 'ml-[20px]'
                } ${isHovered ? 'border-blue-500/30 shadow-blue-500/5' : ''}`}>
                  <div className="flex justify-start mb-2.5">
                    <span className={`inline-flex rounded-md border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${node.badgeColor}`}>
                      {node.badge}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 transition-colors ${isHovered ? 'bg-blue-600 text-white' : ''}`}>
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white">{node.title}</h4>
                  </div>
                  <p className="mt-2 text-xs leading-normal text-slate-500 dark:text-slate-400">{node.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / Tablet Stacked Layout */}
        <div className="lg:hidden w-full max-w-4xl mx-auto px-6 flex flex-col items-center gap-12 z-10">
          {/* Central AI Core (static representation) */}
          <div className="relative flex h-[280px] w-[280px] flex-col items-center justify-center rounded-full border border-blue-500/20 bg-white/80 p-6 text-center shadow-xl dark:bg-slate-950/80">
            <div className="absolute inset-0 rounded-full bg-blue-600/5 blur-xl dark:bg-blue-500/10" />
            <span className="text-[9px] font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase">AI Research Engine</span>
            <h3 className="mt-2 font-heading text-xl font-black text-slate-950 dark:text-white leading-tight">Research Gap<br />Finder AI</h3>
            <span className="mt-2 text-xs font-medium text-blue-600/80 dark:text-blue-400/80">Analyze • Detect • Innovate</span>
            <span className="mt-4 text-[9px] font-semibold text-slate-400 uppercase tracking-wider">Powered by Google Gemini</span>
          </div>

          {/* Stacked Cards Grid */}
          <div className="grid gap-6 sm:grid-cols-2 w-full">
            {nodes.map((node) => {
              const Icon = node.icon;
              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="rounded-3xl border border-black/5 bg-white/70 p-6 text-left shadow-md backdrop-blur-xl transition-all duration-300 dark:border-white/5 dark:bg-slate-950/70 hover:border-blue-500/30 hover:shadow-blue-500/5"
                >
                  <div className="flex justify-start mb-2.5">
                    <span className={`inline-flex rounded-md border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${node.badgeColor}`}>
                      {node.badge}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white">{node.title}</h4>
                  </div>
                  <p className="mt-2 text-xs leading-normal text-slate-500 dark:text-slate-400">{node.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24 lg:px-8 border-t border-white/5">
        <div className="text-center mb-16">
          <div className="inline-flex rounded-full border border-indigo-500/20 bg-indigo-500/5 px-3 py-1 text-xs font-semibold text-indigo-400">
            📊 BUILT FOR ACADEMICS & ENTERPRISES
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Designed for Peak Research Efficiency
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="glass-panel rounded-3xl p-8 border border-white/5 bg-slate-900/40 shadow-xl relative overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-450 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-md">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-950 dark:text-white">{feat.title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: How It Works */}
      <section className="relative py-24 border-t border-white/5 bg-slate-950/10">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
          <div className="inline-flex rounded-full border border-indigo-500/20 bg-indigo-500/5 px-3 py-1 text-xs font-semibold text-indigo-400 mb-6">
            ⚙️ WORKFLOW
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-16">
            How It Works
          </h2>
          
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-[31px] md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-indigo-500 via-purple-500 to-blue-500 opacity-30 md:-translate-x-1/2" />
            
            <div className="space-y-12">
              {[
                { step: "1", title: "Upload Paper", desc: "Drag and drop your academic manuscript (PDF, DOCX, or TXT) securely into our workspace." },
                { step: "2", title: "AI Processing", desc: "Our parser runs custom section analysis and streams text chunks to Google Gemini." },
                { step: "3", title: "Research Gap Detection", desc: "Gemini scans findings, methodologies, and contributions to identify unexplored literature space." },
                { step: "4", title: "Generate Report", desc: "Instantly export structured summaries, gap lists, and new ideas into clean Markdown reports." }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
                >
                  {/* Step Bubble */}
                  <div className="absolute left-0 md:left-1/2 flex h-[64px] w-[64px] items-center justify-center rounded-full bg-slate-900 border-2 border-indigo-500 text-white font-bold text-xl md:-translate-x-1/2 z-10 shadow-lg shadow-indigo-500/20">
                    {item.step}
                  </div>
                  
                  {/* Content Box */}
                  <div className="w-full md:w-[45%] pl-20 md:pl-0 text-left bg-slate-900/40 p-6 rounded-2xl border border-white/5 backdrop-blur-md shadow-sm">
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                  
                  {/* Empty Spacer for balance */}
                  <div className="hidden md:block w-[45%]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Benefits */}
      <section className="relative py-24 mx-auto max-w-7xl px-6 lg:px-8 border-t border-white/5">
        <div className="text-center mb-16">
          <div className="inline-flex rounded-full border border-teal-500/20 bg-teal-500/5 px-3 py-1 text-xs font-semibold text-teal-450 mb-4">
            🚀 ADVANTAGES
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Supercharge Your Literature Review
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Research Gap Detection", desc: "Identify contradictions, assumptions, and unexplored methodologies automatically.", icon: Search },
            { title: "Novelty Score", desc: "Rate the originality of your papers against the baseline academic literature.", icon: Zap },
            { title: "Citation Extraction", desc: "Map bibliography details and cross-check key literature references.", icon: FileText },
            { title: "Methodology Analysis", desc: "Extract research pipelines, variables, datasets, and mathematical workflows.", icon: Brain },
            { title: "Future Scope", desc: "Generate concrete future research directions based on paper limitations.", icon: Rocket },
            { title: "Research Trends", desc: "Align your review topics with current high-novelty active fields.", icon: Database }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className="glass-panel p-6 rounded-2xl border border-white/5 bg-slate-900/20 text-left hover:border-indigo-500/20 transition-all flex gap-4"
              >
                <div className="h-10 w-10 shrink-0 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/15">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-normal">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SECTION 7: Testimonials */}
      <section className="relative py-24 bg-slate-950/25 backdrop-blur-md border-t border-white/5 overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="inline-flex rounded-full border border-pink-500/20 bg-pink-500/5 px-3 py-1 text-xs font-semibold text-pink-400 mb-6">
            🗣️ TESTIMONIALS
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-12">
            Trusted by Researchers Worldwide
          </h2>
          
          {/* Testimonial Active Display */}
          <div className="relative max-w-3xl mx-auto min-h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="glass-panel p-8 rounded-3xl border border-white/5 bg-slate-900/30 text-left relative"
              >
                <Quote className="absolute top-6 right-8 h-10 w-10 text-indigo-500/10" />
                <p className="text-sm text-slate-350 italic leading-relaxed mb-6">
                  "{[
                    "Research Gap Finder AI saved me months of manual reviews. The Gemini analysis detected gaps in ML models that I missed.",
                    "The automated methodology extractor is outstanding. It segments complex dataset workflows from PDFs in seconds.",
                    "The future work generator provided concrete research options that formed the core of my successful PhD proposal."
                  ][activeTestimonial]}"
                </p>
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {["Dr. Elena Rostova", "Prof. Sankar Kumar", "Sarah Jenkins"][activeTestimonial]}
                  </h4>
                  <span className="text-[10px] text-indigo-400 font-semibold">
                    {["Stanford University", "MIT Media Lab", "Oxford University"][activeTestimonial]}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Testimonial Navigation Dots / Arrows */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={() => setActiveTestimonial(prev => (prev === 0 ? 2 : prev - 1))}
              className="h-9 w-9 rounded-full border border-white/5 bg-slate-900/50 text-slate-400 flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${activeTestimonial === idx ? 'w-6 bg-indigo-500' : 'w-1.5 bg-slate-700'}`}
                />
              ))}
            </div>
            <button
              onClick={() => setActiveTestimonial(prev => (prev === 2 ? 0 : prev + 1))}
              className="h-9 w-9 rounded-full border border-white/5 bg-slate-900/50 text-slate-400 flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 8: Final CTA */}
      <section className="relative py-28 border-t border-white/5 overflow-hidden bg-slate-950/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(99,102,241,0.08)_0%,_transparent_75%)] pointer-events-none" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl text-slate-900 dark:text-white leading-tight">
            Ready to Discover Hidden <br />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">
              Research Opportunities?
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Upload your first manuscript today. Leverage Google Gemini analysis to map literature contributions and accelerate your writing speed.
          </p>
          <div className="mt-10 flex justify-center">
            <Link
              to="/dashboard"
              className="group flex items-center gap-2 rounded-full bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:shadow-xl hover:shadow-indigo-500/35 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
            >
              Start Research Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 9: Footer */}
      <footer className="border-t border-white/5 bg-slate-950/30 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 text-left">
          {/* Logo & Slogan */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-400 border border-indigo-500/15">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <span className="font-heading text-lg font-black text-slate-900 dark:text-white leading-none">
                Research Gap <span className="gradient-text-blue">AI</span>
              </span>
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              An AI-powered literature review assistant designed to parse scientific documents, map arguments, and identify gaps instantly.
            </p>
          </div>
          
          {/* Links 1 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-350">Platform</h4>
            <div className="mt-4 space-y-2 flex flex-col">
              <a href="#features" className="text-xs text-slate-500 hover:text-indigo-400 transition-colors">Features</a>
              <Link to="/dashboard" className="text-xs text-slate-500 hover:text-indigo-400 transition-colors">Dashboard</Link>
              <a href="#ecosystem" className="text-xs text-slate-500 hover:text-indigo-400 transition-colors">Ecosystem</a>
            </div>
          </div>
          
          {/* Links 2 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-350">Legal & Social</h4>
            <div className="mt-4 space-y-2 flex flex-col">
              <span className="text-xs text-slate-500 hover:text-indigo-400 transition-colors cursor-pointer">Privacy Policy</span>
              <span className="text-xs text-slate-500 hover:text-indigo-400 transition-colors cursor-pointer">Terms of Service</span>
              <div className="flex gap-4 mt-2">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-xs text-slate-500 hover:text-indigo-400 transition-colors">LinkedIn</a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="text-xs text-slate-500 hover:text-indigo-400 transition-colors">GitHub</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 border-t border-black/5 dark:border-white/5 mt-12 pt-8 text-center text-xs text-slate-500 dark:text-slate-400">
          <p>© 2026 Research Gap Finder AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
