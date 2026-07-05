import React from 'react';

export const KeywordChip = ({ keyword }) => {
  return (
    <span className="px-3.5 py-2 rounded-xl border border-black/5 bg-slate-100 text-xs font-bold text-slate-650 dark:border-white/5 dark:bg-slate-900 dark:text-slate-350 hover:border-blue-500/20 hover:scale-105 transition-all cursor-default select-none">
      #{keyword}
    </span>
  );
};
