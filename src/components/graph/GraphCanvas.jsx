import React, { useRef, useState, useEffect } from 'react';
import Node from './Node';
import Edge from './Edge';

// Graph configuration
const SAMPLE_GRAPH = {
  nodes: [
    { id: '1', label: 'u', x: 200, y: 150 },
    { id: '2', label: 'v', x: 200, y: 350 },
    { id: '3', label: 'w', x: 400, y: 250 },
    { id: '4', label: 'x', x: 600, y: 150 },
    { id: '5', label: 'y', x: 600, y: 350 },
  ],
  edges: [
    { id: 'e1', source: '1', target: '2', weight: 4 },
    { id: 'e2', source: '1', target: '3', weight: 6 },
    { id: 'e3', source: '2', target: '3', weight: 5 },
    { id: 'e4', source: '3', target: '4', weight: 8 },
    { id: 'e5', source: '3', target: '5', weight: 3 },
    { id: 'e6', source: '4', target: '5', weight: 7 },
  ]
};

const GraphCanvas = ({ nodes = SAMPLE_GRAPH.nodes, edges = SAMPLE_GRAPH.edges, nodeStates = {}, edgeStates = {}, dualVars = {} }) => {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  useEffect(() => {
    if (containerRef.current) {
      const { clientWidth, clientHeight } = containerRef.current;
      setDimensions({ width: clientWidth, height: clientHeight });
    }
    
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({ width: containerRef.current.clientWidth, height: containerRef.current.clientHeight });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Compute bounding box of the graph to center it
  const minX = Math.min(...nodes.map(n => n.x));
  const maxX = Math.max(...nodes.map(n => n.x));
  const minY = Math.min(...nodes.map(n => n.y));
  const maxY = Math.max(...nodes.map(n => n.y));
  
  const graphWidth = maxX - minX;
  const graphHeight = maxY - minY;
  
  // Calculate offset to center the graph in the canvas
  const offsetX = (dimensions.width - graphWidth) / 2 - minX;
  const offsetY = (dimensions.height - graphHeight) / 2 - minY;

  return (
    <div className="w-full h-full relative" ref={containerRef}>
      {/* Background grid pattern */}
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#3b82f6 1.5px, transparent 1.5px)', backgroundSize: '40px 40px', backgroundPosition: 'center' }} />
      
      <svg className="w-full h-full absolute inset-0 z-10" overflow="visible">
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(59,130,246,0.2)" />
            <stop offset="100%" stopColor="rgba(59,130,246,0)" />
          </radialGradient>
        </defs>

        <g transform={`translate(${offsetX}, ${offsetY})`}>
          {/* Render Edges */}
          {edges.map(edge => {
            const sourceNode = nodes.find(n => n.id === edge.source);
            const targetNode = nodes.find(n => n.id === edge.target);
            if (!sourceNode || !targetNode) return null;
            
            return (
              <Edge
                key={edge.id}
                sourceX={sourceNode.x}
                sourceY={sourceNode.y}
                targetX={targetNode.x}
                targetY={targetNode.y}
                weight={edge.weight}
                state={edgeStates[edge.id] || 'default'}
                dualVar={dualVars[edge.id] || 0}
              />
            );
          })}
          
          {/* Render Nodes */}
          {nodes.map(node => (
            <Node
              key={node.id}
              id={node.id}
              label={node.label}
              x={node.x}
              y={node.y}
              state={nodeStates[node.id] || 'default'}
              type={node.type}
              cost={node.cost}
              currentSum={node.currentSum}
              dualVar={dualVars[node.id] || 0}
            />
          ))}
        </g>
      </svg>
    </div>
  );
};

export default GraphCanvas;
