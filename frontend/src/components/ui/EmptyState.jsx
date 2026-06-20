import React from 'react';
import { motion } from 'framer-motion';

const EmptyState = ({ 
  icon = "🍱", 
  title, 
  description, 
  actionLabel, 
  onAction,
  className = "" 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex flex-col items-center justify-center text-center p-12 bg-white rounded-3xl border border-dashed border-gray-200 ${className}`}
    >
      <div className="text-7xl mb-6 grayscale">{icon}</div>
      <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 max-w-xs mx-auto leading-relaxed">{description}</p>
      {actionLabel && (
        <button 
          onClick={onAction}
          className="mt-8 px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
        >
          {actionLabel}
        </button>
      )}
    </motion.div>
  );
};

export default EmptyState;
