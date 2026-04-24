import React, { useState } from 'react';
import { X } from 'lucide-react';

const DEFAULT_VC_GRAPH = `{
  "nodes": [
    { "id": "1", "label": "A", "x": 200, "y": 200, "cost": 4 },
    { "id": "2", "label": "B", "x": 400, "y": 150, "cost": 6 },
    { "id": "3", "label": "C", "x": 400, "y": 350, "cost": 5 },
    { "id": "4", "label": "D", "x": 600, "y": 250, "cost": 3 }
  ],
  "edges": [
    { "id": "e1", "source": "1", "target": "2" },
    { "id": "e1", "source": "1", "target": "3" },
    { "id": "e3", "source": "2", "target": "4" },
    { "id": "e4", "source": "3", "target": "4" },
    { "id": "e5", "source": "2", "target": "3" }
  ]
}`;

const DEFAULT_SC_GRAPH = `{
  "nodes": [
    { "id": "s1", "type": "set", "label": "S1", "x": 300, "y": 150, "cost": 7 },
    { "id": "s2", "type": "set", "label": "S2", "x": 500, "y": 150, "cost": 5 },
    { "id": "el1", "type": "element", "label": "1", "x": 200, "y": 350 },
    { "id": "el2", "type": "element", "label": "2", "x": 400, "y": 350 },
    { "id": "el3", "type": "element", "label": "3", "x": 600, "y": 350 }
  ],
  "edges": [
    { "id": "e1", "source": "s1", "target": "el1" },
    { "id": "e2", "source": "s1", "target": "el2" },
    { "id": "e3", "source": "s2", "target": "el2" },
    { "id": "e4", "source": "s2", "target": "el3" }
  ]
}`;

const CustomGraphModal = ({ isOpen, onClose, onApply, activeAlgorithm = 'vertex-cover' }) => {
  const [jsonText, setJsonText] = useState("");
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (isOpen) {
      setJsonText(activeAlgorithm === 'vertex-cover' ? DEFAULT_VC_GRAPH : DEFAULT_SC_GRAPH);
      setError('');
    }
  }, [isOpen, activeAlgorithm]);

  if (!isOpen) return null;

  const handleApply = () => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!parsed.nodes || !Array.isArray(parsed.nodes) || !parsed.edges || !Array.isArray(parsed.edges)) {
        throw new Error("JSON must have 'nodes' and 'edges' arrays.");
      }
      
      // Ensure edges have dualVar default and clean IDs if missing
      parsed.edges = parsed.edges.map((e, idx) => ({
        ...e,
        id: e.id || `e_${idx}`
      }));

      onApply(parsed);
      setError('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-surface border border-surfaceBorder rounded-xl shadow-2xl w-full max-w-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-surfaceBorder flex justify-between items-center bg-surface/50">
          <h2 className="text-xl font-semibold text-white">Custom Graph Data</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 flex-1 flex flex-col">
          <p className="text-sm text-gray-400 mb-4">
            Paste your custom graph JSON below to run the Primal-Dual algorithm on it. Nodes require an <code className="bg-white/10 px-1 rounded">id</code>, <code className="bg-white/10 px-1 rounded">label</code>, visual <code className="bg-white/10 px-1 rounded">x</code> and <code className="bg-white/10 px-1 rounded">y</code> coordinates, and a <code className="bg-white/10 px-1 rounded">cost</code>.
          </p>
          
          <textarea 
            className="w-full h-64 bg-[#0a0a0c] border border-surfaceBorder rounded-md p-4 font-mono text-sm text-gray-300 focus:outline-none focus:border-primary-500/50 resize-none custom-scrollbar"
            value={jsonText}
            onChange={(e) => {
              setJsonText(e.target.value);
              if (error) setError('');
            }}
          />
          
          {error && (
            <div className="mt-4 p-3 bg-danger-500/10 border border-danger-500/20 text-danger-400 rounded-md text-sm">
              Invalid JSON: {error}
            </div>
          )}
        </div>
        
        <div className="px-6 py-4 border-t border-surfaceBorder flex justify-end space-x-3 bg-surface/50">
          <button onClick={onClose} className="px-4 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-white/5 transition-colors">
            Cancel
          </button>
          <button 
            onClick={handleApply}
            className="px-4 py-2 rounded-md text-sm font-medium bg-primary-500 text-white hover:bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.3)] transition-all"
          >
            Apply Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomGraphModal;
