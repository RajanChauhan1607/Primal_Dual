import React from 'react';
import PseudocodeViewer from './PseudocodeViewer';
import { Lightbulb } from 'lucide-react';

const StepExplanation = ({ stepData, pseudocode }) => {
  if (!stepData) return null;
  const { title, description, insight, activeLines, dualVars, nodeSums, selectedNodes } = stepData;

  return (
    <div className="w-full h-full flex flex-col p-6 overflow-y-auto custom-scrollbar border-l border-surfaceBorder bg-surface/30">
      
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-100 mb-2">{title}</h2>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      </div>
      
      {insight && (
        <div className="mb-6 p-4 rounded-lg bg-primary-500/10 border border-primary-500/20 text-blue-100 flex items-start space-x-3 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
          <Lightbulb size={20} className="text-primary-500 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold mb-1 text-sm text-primary-400">Key Insight</h3>
            <p className="text-sm text-blue-200/80">{insight}</p>
          </div>
        </div>
      )}

      <PseudocodeViewer code={pseudocode} activeLines={activeLines} />
      
      <div className="rounded-lg border border-surfaceBorder bg-surface p-4">
        <h3 className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">State Summary</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-gray-500 mb-1">Vertex Cover</div>
            <div className="text-sm font-mono text-success-500 font-bold">
              {selectedNodes.length === 0 ? "∅" : `{ ${selectedNodes.join(', ')} }`}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">Total Dual Objective</div>
            <div className="text-sm font-mono text-gray-300">
              {Object.values(dualVars).reduce((a, b) => a + b, 0)}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default StepExplanation;
