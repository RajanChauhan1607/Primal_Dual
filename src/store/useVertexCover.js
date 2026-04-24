import { useState, useMemo } from 'react';

// Hardcoded graph for the Vertex Cover example
export const VERTEX_COVER_GRAPH = {
  nodes: [
    { id: '1', label: 'A', x: 200, y: 150, cost: 5 },
    { id: '2', label: 'B', x: 200, y: 350, cost: 3 },
    { id: '3', label: 'C', x: 400, y: 250, cost: 8 },
    { id: '4', label: 'D', x: 600, y: 150, cost: 4 },
    { id: '5', label: 'E', x: 600, y: 350, cost: 6 },
  ],
  edges: [
    { id: 'e1', source: '1', target: '2' },
    { id: 'e2', source: '1', target: '3' },
    { id: 'e3', source: '2', target: '3' },
    { id: 'e4', source: '3', target: '4' },
    { id: 'e5', source: '3', target: '5' },
    { id: 'e6', source: '4', target: '5' },
  ]
};

const PSEUDOCODE = [
  "y_e ← 0 for all e ∈ E",
  "C ← ∅",
  "while there exists an uncovered edge e=(u,v) do",
  "  Increase y_e until a node goes tight",
  "  (i.e., until Σ y_e = c_w for w ∈ {u,v})",
  "  if u goes tight then",
  "    C ← C ∪ {u}",
  "  if v goes tight then",
  "    C ← C ∪ {v}",
  "return C"
];

// Pre-calculate the steps for the Vertex Cover Primal-Dual algorithm
function calculateVertexCoverSteps(graph) {
  const steps = [];
  const nodes = [...graph.nodes];
  const edges = [...graph.edges];
  
  let currentDuals = {};
  let currentSums = {};
  let selectedNodes = new Set();
  let coveredEdges = new Set();
  
  nodes.forEach(n => currentSums[n.id] = 0);
  edges.forEach(e => currentDuals[e.id] = 0);

  // Helper to clone state
  const getState = (activeLines, title, desc, insight, activeEdgeId = null, tightNodes = []) => ({
    dualVars: { ...currentDuals },
    nodeSums: { ...currentSums },
    selectedNodes: Array.from(selectedNodes),
    coveredEdges: Array.from(coveredEdges),
    activeEdgeId,
    tightNodes,
    activeLines,
    title,
    description: desc,
    insight,
  });

  // Step 0: Initialization
  steps.push(getState([0, 1], "Initialization", "Start with all dual variables y_e = 0 and an empty Vertex Cover set.", "The dual variables represent how much 'charge' an edge is putting on its end-points. We start with 0 charge."));

  // Main loop
  while (coveredEdges.size < edges.length) {
    steps.push(getState([2], "Find Uncovered Edge", "Looking for an edge that is not yet covered by any node in our set.", "An edge is covered if at least one of its endpoints is in the Vertex Cover."));
    
    // Find first uncovered edge (could use a specific deterministic order)
    const e = edges.find(e => !coveredEdges.has(e.id));
    
    const u = nodes.find(n => n.id === e.source);
    const v = nodes.find(n => n.id === e.target);

    steps.push(getState([3, 4], "Increase Dual Variable", `Selected edge (${u.label}, ${v.label}). We will increase its dual variable until one of its endpoints goes tight.`, `We can increase y_e by min(c_u - sum_u, c_v - sum_v).`, e.id));

    const slackU = u.cost - currentSums[u.id];
    const slackV = v.cost - currentSums[v.id];
    const delta = Math.min(slackU, slackV);

    currentDuals[e.id] += delta;
    currentSums[u.id] += delta;
    currentSums[v.id] += delta;

    const uTight = currentSums[u.id] === u.cost;
    const vTight = currentSums[v.id] === v.cost;
    let newTightNodes = [];
    if (uTight && !selectedNodes.has(u.id)) newTightNodes.push(u.id);
    if (vTight && !selectedNodes.has(v.id)) newTightNodes.push(v.id);

    steps.push(getState([3, 4], "Edge is Tight", `Increased y_${e.id} by ${delta}. Node(s) ${newTightNodes.map(id => nodes.find(n=>n.id===id).label).join(', ')} are now tight.`, `A node is 'tight' when the sum of dual variables on its incident edges equals its cost.`, e.id, newTightNodes));

    if (uTight) {
      if (!selectedNodes.has(u.id)) {
        selectedNodes.add(u.id);
        steps.push(getState([5, 6], "Add to Vertex Cover", `Node ${u.label} is tight, adding it to the Vertex Cover.`, `Once a node is in the cover, all its incident edges are considered covered.`, null, [u.id]));
        edges.forEach(edge => {
          if (edge.source === u.id || edge.target === u.id) coveredEdges.add(edge.id);
        });
      }
    }
    
    if (vTight) {
       if (!selectedNodes.has(v.id)) {
        selectedNodes.add(v.id);
        steps.push(getState([7, 8], "Add to Vertex Cover", `Node ${v.label} is tight, adding it to the Vertex Cover.`, `Once a node is in the cover, all its incident edges are considered covered.`, null, [v.id]));
        edges.forEach(edge => {
          if (edge.source === v.id || edge.target === v.id) coveredEdges.add(edge.id);
        });
      }
    }
  }

  steps.push(getState([9], "Algorithm Complete", "All edges are now covered. The set C is a valid Vertex Cover.", "The Primal-Dual algorithm guarantees a 2-approximation for Vertex Cover."));

  return steps;
}

export const useVertexCover = (customGraph = null) => {
  const activeGraph = customGraph || VERTEX_COVER_GRAPH;
  const steps = useMemo(() => calculateVertexCoverSteps(activeGraph), [activeGraph]);
  
  return {
    graph: activeGraph,
    pseudocode: PSEUDOCODE,
    steps,
    totalSteps: steps.length - 1
  };
};
