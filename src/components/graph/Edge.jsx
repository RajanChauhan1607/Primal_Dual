import React from 'react';
import { motion } from 'framer-motion';

const Edge = ({ sourceX, sourceY, targetX, targetY, weight, state = 'default', dualVar = 0 }) => {
  // Calculate mid-point and angle for weight label
  const midX = (sourceX + targetX) / 2;
  const midY = (sourceY + targetY) / 2;
  
  // Offset weight label slightly so it doesn't overlap line perfectly
  const dx = targetX - sourceX;
  const dy = targetY - sourceY;
  const angle = Math.atan2(dy, dx);
  const offsetDistance = 15;
  const labelX = midX - Math.sin(angle) * offsetDistance;
  const labelY = midY + Math.cos(angle) * offsetDistance;

  // State colors
  let strokeContext = '#3f3f46'; // gray-700
  let strokeWidth = 2;
  let shadowContext = 'none';

  if (state === 'active') {
    strokeContext = '#3b82f6'; // primary
    strokeWidth = 3;
    shadowContext = 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.4))';
  } else if (state === 'tight') {
    strokeContext = '#eab308'; // warning/yellow
    strokeWidth = 4;
    shadowContext = 'drop-shadow(0 0 12px rgba(234, 179, 8, 0.6))';
  } else if (state === 'selected') {
    // maybe for part of solution
    strokeContext = '#22c55e'; // green
    strokeWidth = 3;
    shadowContext = 'drop-shadow(0 0 8px rgba(34, 197, 94, 0.4))';
  }

  // Check if edge is tight
  const isTight = dualVar >= weight;
  
  // Progress of the dual variable
  const progressRatio = weight > 0 ? Math.min(dualVar / weight, 1) : 0;

  return (
    <g>
      {/* Background/Base Line */}
      <motion.line
        x1={sourceX}
        y1={sourceY}
        x2={targetX}
        y2={targetY}
        stroke="#272730" // surfaceBorder
        strokeWidth={strokeWidth}
      />
      
      {/* Dual Variable Progress Line overlay */}
      {dualVar > 0 && (
        <motion.line
          x1={sourceX}
          y1={sourceY}
          x2={sourceX + (targetX - sourceX) * progressRatio}
          y2={sourceY + (targetY - sourceY) * progressRatio}
          stroke={isTight ? '#eab308' : '#3b82f6'}
          strokeWidth={strokeWidth + (isTight ? 1 : 0)}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          style={{ filter: isTight ? 'drop-shadow(0 0 12px rgba(234, 179, 8, 0.6))' : 'none' }}
        />
      )}

      {/* Edge State Line */}
      <motion.line
        x1={sourceX}
        y1={sourceY}
        x2={targetX}
        y2={targetY}
        animate={{
          stroke: strokeContext,
          strokeWidth: strokeWidth,
        }}
        style={{ filter: shadowContext }}
        transition={{ duration: 0.3 }}
        strokeDasharray={state === 'default' ? "5,5" : "none"}
        opacity={dualVar > 0 ? 0.2 : 1} // Fade base line if we are drawing progress
      />

      {/* Weight Label */}
      <motion.g
        initial={{ x: labelX, y: labelY }}
        animate={{ x: labelX, y: labelY }}
        className="pointer-events-none select-none"
      >
        <circle r={12} fill="#15151a" stroke={isTight ? '#eab308' : '#3f3f46'} strokeWidth={1} />
        <motion.text
          textAnchor="middle"
          dy=".3em"
          className="font-mono text-[10px]"
          animate={{
            fill: isTight ? '#fef08a' : '#a1a1aa'
          }}
        >
          {dualVar > 0 ? `${dualVar}/${weight}` : weight}
        </motion.text>
      </motion.g>
    </g>
  );
};

export default Edge;
