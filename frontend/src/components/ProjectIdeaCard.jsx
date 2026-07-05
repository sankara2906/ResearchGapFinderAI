import React from 'react';
import { Lightbulb, ArrowUpRight } from 'lucide-react';

export const ProjectIdeaCard = ({ text, onClick }) => {
  // Extract a clean title if text contains double stars or colon
  const getCleanTitleAndBody = () => {
    if (!text) return { title: 'AI Concept', body: '' };
    
    // Check if matches pattern **Title**: Description
    const match = text.match(/^\*\*(.*?)\*\*:(.*)$/);
    if (match) {
      return { title: match[1].trim(), body: match[2].trim() };
    }
    
    const colonIndex = text.indexOf(':');
    if (colonIndex > 0 && colonIndex < 40) {
      return { 
        title: text.substring(0, colonIndex).replace(/\*/g, '').trim(), 
        body: text.substring(colonIndex + 1).trim() 
      };
    }
    
    return { title: 'Innovative Concept', body: text };
  };

  const { title, body } = getCleanTitleAndBody();

  return (
    <div 
      onClick={onClick}
      className="group p-5 rounded-2xl border border-blue-500/10 bg-blue-600/5 hover:border-blue-500/30 hover:bg-blue-600/10 transition-all duration-300 cursor-pointer relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 h-16 w-16 bg-blue-600/5 blur-2xl rounded-full group-hover:bg-blue-600/10 transition-colors pointer-events-none" />
      
      <div className="flex items-center justify-between gap-3 mb-2.5">
        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
          <Lightbulb className="h-4 w-4 shrink-0" />
          <h4 className="text-xs font-black text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors leading-snug">{title}</h4>
        </div>
        <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-blue-500 transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transform duration-300 shrink-0" />
      </div>
      <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed">{body}</p>
    </div>
  );
};
