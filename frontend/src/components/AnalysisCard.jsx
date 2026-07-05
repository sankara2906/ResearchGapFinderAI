import React from 'react';

export const AnalysisCard = ({ title, icon: Icon, children, className = "" }) => {
  return (
    <div className={`glass-panel p-6 rounded-[24px] border border-black/5 dark:border-white/5 hover:border-blue-500/20 transition-all ${className}`}>
      <div className="flex items-center gap-2.5 mb-4 text-blue-600 dark:text-blue-400">
        {Icon && <Icon className="h-5 w-5" />}
        <h3 className="font-bold text-sm text-slate-900 dark:text-white">{title}</h3>
      </div>
      <div className="text-xs leading-relaxed text-slate-650 dark:text-slate-400">
        {children}
      </div>
    </div>
  );
};
