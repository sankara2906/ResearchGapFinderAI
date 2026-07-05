import React from 'react';
import { CircularProgress } from './CircularProgress';

export const MetricCard = ({ title, value, label, color }) => {
  return (
    <div className="glass-panel p-6 rounded-[24px] border border-black/5 dark:border-white/5 flex flex-col items-center justify-center text-center hover:border-blue-500/25 transition-all duration-300">
      <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-550 uppercase tracking-widest mb-4 self-start">{title}</h4>
      <CircularProgress value={value} label={label} color={color} size={110} />
    </div>
  );
};
