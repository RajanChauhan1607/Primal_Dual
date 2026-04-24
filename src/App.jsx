import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import ControlPanel from './components/layout/ControlPanel';
import GraphCanvas from './components/graph/GraphCanvas';
import StepExplanation from './components/explanation/StepExplanation';
import TheoryPanel from './components/layout/TheoryPanel';
import CustomGraphModal from './components/layout/CustomGraphModal';
import { useVertexCover } from './store/useVertexCover';
import { useSetCover } from './store/useSetCover';

function App() {
  const [activeAlgorithm, setActiveAlgorithm] = useState('vertex-cover');
  const [customGraph, setCustomGraph] = useState(null);
  
  const vcData = useVertexCover(customGraph);
  const scData = useSetCover(customGraph);
  const { graph, pseudocode, steps, totalSteps } = activeAlgorithm === 'vertex-cover' ? vcData : scData;
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [activeTab, setActiveTab] = useState('visualizer');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAlgorithmChange = (algo) => {
    setActiveAlgorithm(algo);
    setCustomGraph(null); // Reset custom graph when switching algorithms
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleApplyCustomGraph = (graphData) => {
    setCustomGraph(graphData);
    setCurrentStep(0);
    setIsPlaying(false);
  };

  // Animation frame loop for playback
  useEffect(() => {
    let interval;
    if (isPlaying && currentStep < totalSteps) {
      interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= totalSteps - 1) {
            setIsPlaying(false);
            return totalSteps;
          }
          return prev + 1;
        });
      }, 2000 / speed); // 2 seconds per step default
    } else if (currentStep >= totalSteps) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, totalSteps, speed]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying(p => !p);
      } else if (e.code === 'ArrowRight') {
        setCurrentStep(p => Math.min(p + 1, totalSteps));
      } else if (e.code === 'ArrowLeft') {
        setCurrentStep(p => Math.max(p - 1, 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSteps]);

  const stepData = steps[currentStep] || steps[0];

  // Map step data back to node/edge states for the GraphCanvas
  const nodeStates = {};
  const edgeStates = {};
  const enrichedNodes = graph.nodes.map(n => ({
    ...n,
    currentSum: stepData.nodeSums[n.id] || 0
  }));

  if (activeAlgorithm === 'vertex-cover') {
    graph.edges.forEach(e => {
      if (stepData.coveredEdges?.includes(e.id)) {
        edgeStates[e.id] = stepData.activeEdgeId === e.id ? 'active' : 'default';
      }
      if (stepData.activeEdgeId === e.id) {
        edgeStates[e.id] = 'active';
      } else if (stepData.dualVars && stepData.dualVars[e.id] > 0) {
        const uTight = stepData.nodeSums[e.source] >= graph.nodes.find(n=>n.id===e.source).cost;
        const vTight = stepData.nodeSums[e.target] >= graph.nodes.find(n=>n.id===e.target).cost;
        if (uTight || vTight) edgeStates[e.id] = 'tight';
      }
    });

    graph.nodes.forEach(n => {
      if (stepData.selectedNodes?.includes(n.id)) {
        nodeStates[n.id] = 'selected';
      } else if (stepData.tightNodes?.includes(n.id)) {
        nodeStates[n.id] = 'tight';
      } else if (stepData.activeEdgeId) {
        const activeEdge = graph.edges.find(e => e.id === stepData.activeEdgeId);
        if (activeEdge && (activeEdge.source === n.id || activeEdge.target === n.id)) {
          nodeStates[n.id] = 'active';
        }
      }
    });
  } else {
    // Set Cover logic
    graph.edges.forEach(e => {
      const isConnectedToActiveElem = stepData.activeElementId && (e.source === stepData.activeElementId || e.target === stepData.activeElementId);
      if (isConnectedToActiveElem) {
        edgeStates[e.id] = 'active';
      } else if (stepData.dualVars) {
         const d = stepData.dualVars[e.target] || stepData.dualVars[e.source];
         if (d > 0) edgeStates[e.id] = 'tight';
      }
    });

    graph.nodes.forEach(n => {
      if (stepData.selectedNodes?.includes(n.id)) {
        nodeStates[n.id] = 'selected';
      } else if (stepData.tightNodes?.includes(n.id)) {
        nodeStates[n.id] = 'tight';
      } else if (n.id === stepData.activeElementId) {
        nodeStates[n.id] = 'active';
      } else if (stepData.coveredElements?.includes(n.id)) {
        nodeStates[n.id] = 'default'; // Let it blend in when covered since the Sets glow green
      }
    });
  }

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-background relative">
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onCustomExample={() => setIsModalOpen(true)} 
        activeAlgorithm={activeAlgorithm}
        onAlgorithmChange={handleAlgorithmChange}
      />
      
      {activeTab === 'visualizer' ? (
        <>
          {/* Main Workspace */}
          <main className="flex-1 flex overflow-hidden relative z-0">
            {/* Left Side: Graph Visualization (65%) */}
            <section className="w-[65%] h-full relative">
              <GraphCanvas 
                nodes={enrichedNodes}
                edges={graph.edges}
                nodeStates={nodeStates}
                edgeStates={edgeStates}
                dualVars={stepData.dualVars}
              />
            </section>
            
            {/* Right Side: Explanation Panel (35%) */}
            <section className="w-[35%] h-full relative shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-10 border-l border-surfaceBorder/50">
              <StepExplanation 
                stepData={stepData}
                pseudocode={pseudocode}
              />
            </section>
          </main>

          <ControlPanel 
            isPlaying={isPlaying}
            onPlayPause={() => setIsPlaying(!isPlaying)}
            currentStep={currentStep}
            totalSteps={totalSteps}
            onNext={() => setCurrentStep(Math.min(currentStep + 1, totalSteps))}
            onPrev={() => setCurrentStep(Math.max(currentStep - 1, 0))}
            onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
            speed={speed}
            onSpeedChange={setSpeed}
          />
        </>
      ) : (
        <main className="flex-1 overflow-hidden relative z-0">
          <TheoryPanel />
        </main>
      )}

      <CustomGraphModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onApply={handleApplyCustomGraph} 
        activeAlgorithm={activeAlgorithm}
      />
    </div>
  );
}

export default App;
