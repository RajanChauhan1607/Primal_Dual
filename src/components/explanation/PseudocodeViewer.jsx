import React from 'react';
import { motion } from 'framer-motion';

const PseudocodeViewer = ({ code, activeLines = [] }) => {
  return (
    <div className="flex-1 rounded-lg border border-surfaceBorder bg-[#0d0d12] p-4 font-mono text-sm mb-6 overflow-hidden flex flex-col shadow-inner relative">
      <div className="text-gray-500 pointer-events-none select-none mb-3 border-b border-surfaceBorder/50 pb-2 text-xs font-semibold tracking-wider uppercase flex justify-between">
        <span>Algorithm: Primal-Dual</span>
      </div>
      <div className="flex-1 overflow-y-auto custom-scrollbar relative">
        {code.map((line, index) => {
          const isActive = activeLines.includes(index);
          return (
            <div 
              key={index} 
              className={`relative px-2 py-1 flex items-center rounded transition-colors duration-200 ${isActive ? 'bg-primary-500/20' : 'hover:bg-white/5'}`}
            >
              {isActive && (
                <motion.div 
                  layoutId="activeLineHighlight"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-primary-500 rounded-l" 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
              )}
              <span className="w-6 text-right text-gray-600 select-none mr-4 text-xs">{index + 1}</span>
              <span className={`whitespace-pre ${isActive ? 'text-blue-100 font-medium' : 'text-gray-400'}`}>
                {line}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PseudocodeViewer;
