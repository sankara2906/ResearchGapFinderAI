import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable glass-morphism card with hover animation.
 */
export const GlassCard = ({ children, className = '', ...props }) => {
  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`glass-panel border border-black/5 dark:border-white/5 rounded-3xl p-6 shadow-sm backdrop-blur-md bg-white/40 dark:bg-slate-900/40 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
