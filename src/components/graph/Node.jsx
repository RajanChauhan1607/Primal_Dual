import React from 'react';
import { motion } from 'framer-motion';

const Node = ({ x, y, id, label, state = 'default', cost = 0, currentSum = 0, type = 'node', dualVar = 0 }) => {
  // States: 'default', 'active', 'tight', 'selected'
  
  let fillContext = '#15151a'; // bg-surface
  let strokeContext = '#3f3f46'; // gray-700
  let textContext = '#a1a1aa'; // gray-400
  let shadowContext = 'none';

  if (state === 'active') {
    strokeContext = '#3b82f6';
    textContext = '#bfdbfe';
    shadowContext = '0 0 15px rgba(59, 130, 246, 0.6)';
  } else if (state === 'tight') {
    strokeContext = '#eab308'; // yellow
    fillContext = '#422006'; // dark yellow bg
    textContext = '#fef08a';
    shadowContext = '0 0 15px rgba(234, 179, 8, 0.6)';
  } else if (state === 'selected') {
    fillContext = '#22c55e'; // green bg
    strokeContext = '#22c55e';
    textContext = '#000000';
    shadowContext = '0 0 20px rgba(34, 197, 94, 0.6)';
  }

  const isTight = currentSum >= cost && type !== 'element';
  const displayValue = type === 'element' ? `y: ${dualVar}` : `${currentSum}/${cost}`;

  return (
    <motion.g
      initial={{ x, y }}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 100, damping: 15 }}
      style={{ cursor: 'pointer' }}
    >
      {type === 'set' ? (
        <motion.rect
          x={-22}
          y={-22}
          width={44}
          height={44}
          rx={8}
          initial={false}
          animate={{
            fill: fillContext,
            stroke: strokeContext,
            strokeWidth: state === 'selected' ? 0 : 3,
            scale: state === 'selected' ? 1.15 : state === 'tight' ? 1.05 : 1,
          }}
          transition={{ duration: 0.3 }}
          style={{ filter: shadowContext !== 'none' ? `drop-shadow(${shadowContext})` : 'none' }}
        />
      ) : (
        <motion.circle
          r={22}
          initial={false}
          animate={{
            fill: fillContext,
            stroke: strokeContext,
            strokeWidth: state === 'selected' ? 0 : 3,
            scale: state === 'selected' ? 1.15 : state === 'tight' ? 1.05 : 1,
          }}
          transition={{ duration: 0.3 }}
          style={{ filter: shadowContext !== 'none' ? `drop-shadow(${shadowContext})` : 'none' }}
        />
      )}
      
      <motion.text
        textAnchor="middle"
        dy=".3em"
        animate={{
          fill: textContext,
          fontWeight: state === 'selected' ? 'bold' : 'normal'
        }}
        className="font-mono text-sm pointer-events-none select-none"
      >
        {label}
      </motion.text>
      
      {/* Cost display */}
      <motion.rect
        x={-20}
        y={-40}
        width={40}
        height={16}
        rx={4}
        fill="#15151a"
        stroke={isTight ? '#eab308' : (type === 'element' && dualVar > 0 ? '#3b82f6' : '#3f3f46')}
        strokeWidth={1}
      />
      <motion.text
        textAnchor="middle"
        dy="-2.5em"
        animate={{ fill: isTight ? '#fef08a' : (type === 'element' && dualVar > 0 ? '#bfdbfe' : '#a1a1aa') }}
        className="font-mono text-[9px] pointer-events-none select-none"
      >
        {displayValue}
      </motion.text>
    </motion.g>
  );
};

export default Node;
