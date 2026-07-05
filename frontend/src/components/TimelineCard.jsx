import React from 'react';

export const TimelineCard = ({ idx, text }) => {
  return (
    <div className="flex gap-4 relative">
      <div className="flex flex-col items-center">
        <div className="h-7 w-7 rounded-full bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-xs font-bold text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 z-10 shrink-0">
          {idx}
        </div>
        <div className="w-0.5 bg-slate-200 dark:bg-slate-800 flex-grow my-1" />
      </div>
      <div className="flex-grow pb-6">
        <div className="p-4.5 rounded-2xl border border-black/5 bg-white/40 dark:bg-slate-950/20 dark:border-white/5 backdrop-blur-md hover:border-blue-500/20 transition-all duration-300">
          <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed">{text}</p>
        </div>
      </div>
    </div>
  );
};
