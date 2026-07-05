import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Send, User, Paperclip, Mic, FileText, Cpu, 
  Search, Sparkles, Loader2, CheckCircle2
} from 'lucide-react';

export const AIChat = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // States
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Ref for chat scrolling
  const messagesEndRef = useRef(null);
  const chatInputRef = useRef(null);

  // Auto-scroll on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating]);

  const handleSend = (textToSend) => {
    const promptText = textToSend || inputVal;
    if (!promptText.trim() || isGenerating) return;

    // Add user message
    const userMsg = { 
      sender: 'user', 
      text: promptText, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsGenerating(true);

    // Simulate AI response based on keywords
    setTimeout(() => {
      let aiText = '';
      const normText = promptText.toLowerCase();

      if (normText.includes('gap') || normText.includes('find research gaps')) {
        aiText = `### Identified Literature Gaps & Disconnects

Based on your uploaded papers, Gemini detected **3 primary research gaps**:

| # | Gap Description | Literature Disconnect | Priority |
|---|-----------------|-----------------------|----------|
| 1 | **Scalability of Federated Learning in Low-Bandwidth** | Most papers assume high-speed edge channels. Lack of async parameter averaging benchmarks. | **High** |
| 2 | **Privacy Leakage via Gradient Inversion** | Existing defenses (DP, cryptographic masks) introduce massive accuracy overheads (>14%). | **Medium** |
| 3 | **Client Non-IID Bias Alignment** | Current models struggle to converge when client data distribution is highly skewed. | **High** |

Would you like me to generate a concrete research proposal addressing **Gap #1**?`;
      } else if (normText.includes('summarize') || normText.includes('summary')) {
        aiText = `### Executive AI Summary

**Paper Title:** *Optimizing Gradient Flow in Decentralized Deep Learning*
**Target Venue:** *IEEE Transactions on Pattern Analysis* (2025)

**1. Core Hypothesis:**
The authors propose an asynchronous gradient pipeline to reduce idle GPU wait times in decentralized data parallel workloads.

**2. Key Contributions:**
* Introduced **AsyncFlow**, a dynamic gradient buffer queueing model.
* Reduced communication synchronization locks by **42%**.
* Maintained final validation accuracy bounds within **±0.25%** of synchronous SGD.

**3. Key Findings:**
Tests on CIFAR-100 and ImageNet demonstrate linear scaling behavior up to 64 compute nodes before latency bottlenecks dominate.`;
      } else if (normText.includes('methodology') || normText.includes('explain methodology')) {
        aiText = `### Research Methodology Deconstruction

The papers utilize a **Mixed-Method Quantitative Validation** architecture:

1. **Analytical Bounds Simulation:**
   Mathematical proof of convergence using Lyapunov stability criteria. The updates satisfy the bounded variance constraint:
   
   $$\\mathbb{E}[\\|g_t - \\nabla f(x_t)\\|^2] \\le \\sigma^2$$
   
2. **Experimental Evaluation:**
   * **Compute Infrastructure:** 8x NVIDIA H100 GPU nodes.
   * **Datasets:** ImageNet (ILSVRC) and custom synthetic tabular partitions.
   * **Hyperparameters:** AdamW Optimizer, $\\beta_1 = 0.9, \\beta_2 = 0.999$, weight decay $= 0.01$.`;
      } else if (normText.includes('future work') || normText.includes('suggest future work')) {
        aiText = `### Recommended Future Research Directions

1. **Adaptive Communication Compression:**
   Investigate combining AsyncFlow queueing with dynamically scaled vector quantization (e.g., Natural 1-Bit quantization) to preserve network efficiency.
2. **Heterogeneous Device Scaling:**
   Extend current convergence proofs to cover scenarios with varying device computation speeds (Straggler Mitigation).
3. **Cross-Silo Security Auditing:**
   Integrate zero-knowledge proof checks to audit compute integrity without decrypting localized local buffers.`;
      } else {
        aiText = `### Analysis Complete

I have processed your query regarding the uploaded manuscripts. 

**Key Insights:**
* Found strong references to federated convergence optimization.
* Methodology conforms to modern distributed benchmarking criteria.
* Limitations indicate high susceptibility to communication stragglers.

How else can I assist your literature review? You can ask me to *find research gaps*, *extract methodology*, *summarize papers*, or *suggest future work*.`;
      }

      const aiMsg = { 
        sender: 'ai', 
        text: aiText, 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsGenerating(false);
    }, 2000);
  };

  const handleSuggestionClick = (prompt) => {
    handleSend(prompt);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex-grow flex flex-col justify-between overflow-hidden relative z-10 w-full max-w-4xl mx-auto h-[calc(100vh-72px)] p-6">
      
      {/* Scrollable conversation pane */}
      <div className="flex-grow overflow-y-auto px-6 py-8 w-full space-y-6 text-left">
        {messages.length === 0 ? (
          /* Welcome Jumbotron & Core Orb Screen */
          <div className="text-center py-10 flex flex-col items-center">
            
            {/* Premium Floating Animated Core Orb */}
            <div className="relative h-48 w-48 flex items-center justify-center mb-8">
              {/* Outermost Ring Glow */}
              <div className="absolute inset-0 rounded-full border border-indigo-500/10 bg-indigo-500/5 blur-xl animate-pulse duration-[3000ms]" />
              
              {/* Orbiting particles simulation */}
              <div className="absolute h-40 w-40 rounded-full border border-dashed border-indigo-500/20 animate-spin duration-[15s]" />
              <div className="absolute h-32 w-32 rounded-full border border-double border-cyan-500/10 animate-spin duration-[25s] reverse" />

              {/* Outer Glassmorphic Sphere */}
              <div className="absolute h-28 w-28 rounded-full border border-white/5 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 backdrop-blur-md shadow-2xl flex items-center justify-center animate-bounce duration-[6000ms]">
                {/* Glowing Core Orb */}
                <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-[#3B82F6] via-[#8B5CF6] to-[#7C3AED] shadow-[0_0_30px_rgba(139,92,246,0.4)] flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-white animate-pulse" />
                </div>
              </div>
              
              {/* Ambient floating points */}
              <div className="absolute top-8 left-12 h-1.5 w-1.5 rounded-full bg-[#8B5CF6]/50 animate-ping" />
              <div className="absolute bottom-10 right-14 h-2 w-2 rounded-full bg-blue-400/50 animate-pulse" />
            </div>

            <h1 className="text-2xl font-black tracking-tight text-white mb-2.5">
              Research Gap AI Assistant
            </h1>
            <p className="text-xs text-[#94A3B8] max-w-lg leading-relaxed mb-10">
              Ask questions about your uploaded research papers, discover research gaps, summarize literature, compare papers, and generate future work.
            </p>

            {/* Clickable Quick Suggestions */}
            <div className="w-full max-w-2xl text-left">
              <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest block mb-3.5">Suggested Action Prompts</span>
              <div className="flex flex-wrap gap-2">
                {[
                  'Summarize Paper', 'Find Research Gaps', 'Generate Future Work', 
                  'Explain Methodology', 'Extract Contributions', 'Find Limitations', 
                  'Compare Two Papers', 'Generate Research Questions'
                ].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleSuggestionClick(chip)}
                    className="px-3.5 py-2.5 rounded-xl border border-white/5 bg-[#141F3D] hover:bg-[#1B2950] text-xs font-medium text-[#94A3B8] hover:text-white hover:border-[#3B82F6]/30 transition-all cursor-pointer shadow-sm hover:scale-[1.02]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Active Messages Panel */
          <div className="space-y-6">
            {messages.map((msg, i) => (
              <div 
                key={i} 
                className={`flex gap-4 text-xs ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="h-8 w-8 rounded-lg bg-blue-600/10 text-[#3B82F6] border border-blue-500/20 flex items-center justify-center shrink-0">
                    <Cpu className="h-4 w-4" />
                  </div>
                )}

                <div className={`max-w-2xl rounded-2xl p-5 border text-left leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-[#3B82F6] to-[#2563EB] border-transparent text-white shadow-md shadow-blue-500/5'
                    : 'bg-[#141F3D] border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.15)] text-slate-200'
                }`}>
                  <div className="space-y-3 prose dark:prose-invert">
                    {msg.text.split('\n\n').map((para, pIdx) => {
                      // Render Table
                      if (para.includes('|')) {
                        const rows = para.split('\n').filter(r => r.trim());
                        return (
                          <div key={pIdx} className="overflow-x-auto my-3 border border-white/5 rounded-xl">
                            <table className="w-full text-xs text-left">
                              <thead className="bg-[#0B1224] text-[#94A3B8] font-semibold border-b border-white/5">
                                <tr>
                                  {rows[0].split('|').slice(1, -1).map((h, hIdx) => (
                                    <th key={hIdx} className="px-4 py-2">{h.trim()}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-white/5">
                                {rows.slice(2).map((r, rIdx) => (
                                  <tr key={rIdx} className="hover:bg-[#1B2950]/20">
                                    {r.split('|').slice(1, -1).map((c, cIdx) => (
                                      <td key={cIdx} className="px-4 py-2">{c.trim()}</td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        );
                      }

                      // Render Header
                      if (para.startsWith('###')) {
                        return <h3 key={pIdx} className="text-sm font-bold text-white border-b border-white/5 pb-1 mt-4">{para.replace('###', '').trim()}</h3>;
                      }

                      // Render List
                      if (para.startsWith('* ') || para.startsWith('1. ')) {
                        return (
                          <ul key={pIdx} className="list-disc pl-5 space-y-1">
                            {para.split('\n').map((li, lIdx) => (
                              <li key={lIdx}>{li.replace(/^(\*\s|1\.\s)/, '').trim()}</li>
                            ))}
                          </ul>
                        );
                      }

                      // Standard paragraph
                      return <p key={pIdx} className="text-slate-350 leading-normal">{para}</p>;
                    })}
                  </div>
                  <span className="text-[9px] text-[#94A3B8] block mt-3 text-right">{msg.time}</span>
                </div>

                {msg.sender === 'user' && (
                  <div className="h-8 w-8 rounded-lg bg-[#141F3D] text-white flex items-center justify-center shrink-0 border border-white/5">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}

            {/* Streaming Indicator */}
            {isGenerating && (
              <div className="flex gap-4 text-xs justify-start">
                <div className="h-8 w-8 rounded-lg bg-blue-600/10 text-[#3B82F6] border border-blue-500/20 flex items-center justify-center shrink-0">
                  <Cpu className="h-4 w-4" />
                </div>
                <div className="rounded-2xl p-4 bg-[#141F3D] border border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.15)] text-slate-400 flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-[#3B82F6]" />
                  <span>Gemini is generating response...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input box section */}
      <div className="w-full">
        {/* Card color #141F3D and border with blue hover shadow glow */}
        <div className="relative rounded-2xl border border-white/5 bg-[#141F3D] p-3.5 shadow-xl hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all">
          
          {/* Input field */}
          <textarea
            ref={chatInputRef}
            rows={2}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ask anything about your research..."
            className="w-full bg-transparent border-none outline-none text-xs text-slate-200 placeholder-slate-500 resize-none pr-12 focus:ring-0 focus:outline-none"
          />

          {/* Input Action Controls */}
          <div className="flex justify-between items-center border-t border-white/5 pt-3 mt-2">
            <div className="flex items-center gap-1.5">
              <button className="h-8 w-8 flex items-center justify-center rounded-lg bg-white/2 hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer" title="Attachment">
                <Paperclip className="h-4 w-4" />
              </button>
              <button className="h-8 w-8 flex items-center justify-center rounded-lg bg-white/2 hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer" title="Microphone">
                <Mic className="h-4 w-4" />
              </button>
              <button className="h-8 w-8 flex items-center justify-center rounded-lg bg-white/2 hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer" title="Upload PDF">
                <span className="text-[9px] font-bold">PDF</span>
              </button>
              <button className="h-8 w-8 flex items-center justify-center rounded-lg bg-white/2 hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer" title="Upload DOCX">
                <span className="text-[9px] font-bold">DOCX</span>
              </button>
            </div>

            {/* Blue Gradient Send button (#3B82F6 -> #2563EB) */}
            <button
              onClick={() => handleSend()}
              disabled={!inputVal.trim() || isGenerating}
              className="h-9 w-9 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-white flex items-center justify-center transition-all shadow-md hover:scale-105 hover:shadow-[0_0_10px_rgba(59,130,246,0.3)] cursor-pointer disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Bottom status bar */}
        <div className="flex items-center justify-between text-[9px] text-[#94A3B8] mt-3 px-1.5">
          <span className="flex items-center gap-1.5"><CheckCircle2 className="h-3 w-3 text-[#10B981]" /> Connected to Gemini</span>
          <span className="flex items-center gap-1.5"><Cpu className="h-3 w-3 text-[#8B5CF6]" /> AI Engine Active</span>
          <span className="flex items-center gap-1.5"><FileText className="h-3 w-3 text-[#3B82F6]" /> PDF Parser Active</span>
          <span>AI Ready</span>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
