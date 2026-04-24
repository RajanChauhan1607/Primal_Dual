import { useState, useMemo } from 'react';

// Default Bipartite Graph for Set Cover
export const SET_COVER_GRAPH = {
  nodes: [
    { id: 's1', type: 'set', label: 'S1', x: 200, y: 100, cost: 5 },
    { id: 's2', type: 'set', label: 'S2', x: 400, y: 100, cost: 3 },
    { id: 's3', type: 'set', label: 'S3', x: 600, y: 100, cost: 6 },
    
    { id: 'el1', type: 'element', label: 'e1', x: 150, y: 350 },
    { id: 'el2', type: 'element', label: 'e2', x: 300, y: 350 },
    { id: 'el3', type: 'element', label: 'e3', x: 450, y: 350 },
    { id: 'el4', type: 'element', label: 'e4', x: 600, y: 350 },
  ],
  edges: [
    { id: 'e1', source: 's1', target: 'el1' },
    { id: 'e2', source: 's1', target: 'el2' },
    { id: 'e3', source: 's2', target: 'el2' },
    { id: 'e4', source: 's2', target: 'el3' },
    { id: 'e5', source: 's3', target: 'el3' },
    { id: 'e6', source: 's3', target: 'el4' },
    { id: 'e7', source: 's3', target: 'el1' },
  ]
};

const PSEUDOCODE = [
  "y_e ← 0 for all elements e ∈ E",
  "C ← ∅ (Selected Sets)",
  "while there is an uncovered element e do",
  "  Increase y_e until some Set S containing e goes tight",
  "  (i.e., until Σ_e y_e = c_S for some S)",
  "  Add tight Set(s) to C",
  "  Mark all elements within the chosen Sets as covered",
  "return C"
];

function calculateSetCoverSteps(graph) {
  const steps = [];
  const nodes = [...graph.nodes];
  const edges = [...graph.edges];
  
  const sets = nodes.filter(n => n.type === 'set' || !n.type); // fallback to set
  const elements = nodes.filter(n => n.type === 'element');
  
  let currentDuals = {}; // keyed by element id
  let currentSums = {}; // keyed by set id
  let selectedSets = new Set();
  let coveredElements = new Set();
  
  sets.forEach(s => currentSums[s.id] = 0);
  elements.forEach(e => currentDuals[e.id] = 0);

  // Helper to clone state
  const getState = (activeLines, title, desc, insight, activeElementId = null, tightSets = []) => ({
    dualVars: { ...currentDuals }, // Note: dualVars are on ELEMENTS now
    nodeSums: { ...currentSums },
    selectedNodes: Array.from(selectedSets),
    tightNodes: tightSets,
    coveredElements: Array.from(coveredElements),
    activeElementId,
    activeLines,
    title,
    description: desc,
    insight,
  });

  steps.push(getState([0, 1], "Initialization", "Start with all element dual variables y_e = 0 and an empty Cover.", "In Set Cover, dual variables act as 'charges' pushed by elements up to the Sets containing them."));

  while (coveredElements.size < elements.length) {
    steps.push(getState([2], "Find Uncovered Element", "Look for an element that hasn't been covered by any Set in C.", "An element is covered if it belongs to any Set that we have chosen."));
    
    const eId = elements.find(el => !coveredElements.has(el.id))?.id;
    if (!eId) break; // Defensive
    const el = elements.find(el => el.id === eId);

    // Find all Sets containing this element
    const containingSetsIds = edges.filter(edge => edge.target === eId || edge.source === eId).map(edge => edge.source === eId ? edge.target : edge.source);
    const validSets = sets.filter(s => containingSetsIds.includes(s.id));

    steps.push(getState([3, 4], "Increase Dual Variable", `Selected element '${el.label}'. We will raise its dual variable until a Set goes tight.`, `We analyze how much slack is left in the Sets containing '${el.label}'.`, eId));

    // Calculate maximum increase
    let minSlack = Infinity;
    validSets.forEach(s => {
      const slack = s.cost - currentSums[s.id];
      if (slack < minSlack) minSlack = slack;
    });

    // Apply increase
    currentDuals[eId] += minSlack;
    validSets.forEach(s => {
      currentSums[s.id] += minSlack;
    });

    // Find newly tight sets
    const newlyTightSets = validSets.filter(s => currentSums[s.id] >= s.cost);
    
    steps.push(getState([3, 4], "Set goes Tight", `Element '${el.label}' raised its dual variable by ${minSlack}. Sets [${newlyTightSets.map(s=>s.label).join(', ')}] are now tight!`, `A Set goes 'tight' when the total dual charge from its elements perfectly equals its cost.`, eId, newlyTightSets.map(s=>s.id)));

    // Choose tight sets
    newlyTightSets.forEach(s => {
      if (!selectedSets.has(s.id)) {
        selectedSets.add(s.id);
        steps.push(getState([5, 6], "Add to Set Cover", `Set '${s.label}' is added to the valid output cover C.`, `Once a Set is selected, every element it contains is officially considered 'covered'.`, eId, newlyTightSets.map(s=>s.id)));
        
        // Mark elements as covered
        const elementsInS = edges.filter(edge => edge.source === s.id || edge.target === s.id).map(edge => edge.source === s.id ? edge.target : edge.source);
        elementsInS.forEach(elemId => coveredElements.add(elemId));
      }
    });
  }

  steps.push(getState([7], "Algorithm Complete", "All elements have been successfully covered by the chosen Sets.", "The dual solution created guarantees an f-factor approximation, where f is the maximum frequency of an element."));

  return steps;
}

export const useSetCover = (customGraph = null) => {
  const activeGraph = customGraph || SET_COVER_GRAPH;
  const steps = useMemo(() => calculateSetCoverSteps(activeGraph), [activeGraph]);
  
  return {
    graph: activeGraph,
    pseudocode: PSEUDOCODE,
    steps,
    totalSteps: steps.length - 1
  };
};
