import React from 'react';

const TheoryPanel = () => {
  return (
    <div className="w-full h-full p-12 overflow-y-auto text-gray-200">
      <div className="max-w-3xl mx-auto glass-panel p-10 rounded-xl">
        <h1 className="text-3xl font-bold mb-6 text-primary-400">Primal-Dual Approximation Algorithms</h1>
        
        <p className="mb-6 leading-relaxed text-gray-300">
          The primal-dual method is a powerful paradigm for designing approximation algorithms for NP-hard problems. It works by simultaneously constructing a feasible dual solution and a feasible primal solution.
        </p>

        <h2 className="text-2xl font-semibold mb-4 mt-8 text-white">The Vertex Cover Problem</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          Given an undirected graph <span className="font-mono text-primary-300">G = (V, E)</span> and a cost <span className="font-mono text-primary-300">c(v) &ge; 0</span> for each vertex <span className="font-mono text-primary-300">v &isin; V</span>, the goal is to find a minimum-cost subset of vertices <span className="font-mono text-primary-300">C &subseteq; V</span> such that every edge has at least one endpoint in <span className="font-mono text-primary-300">C</span>.
        </p>

        <div className="bg-surface/50 border border-surfaceBorder rounded-lg p-6 mb-8 mt-4 overflow-x-auto">
          <h3 className="text-lg font-mono mb-2 text-warning-400">Primal (LP)</h3>
          <p className="text-sm font-mono text-gray-400 mb-4 whitespace-pre min-w-max">
            Minimize  &Sigma; c_v &middot; x_v&NewLine;
            Subject to:  x_u + x_v &ge; 1   &forall; e=(u,v) &isin; E&NewLine;
                         x_v &ge; 0         &forall; v &isin; V
          </p>

          <h3 className="text-lg font-mono mb-2 text-warning-400 mt-6">Dual (LP)</h3>
          <p className="text-sm font-mono text-gray-400 whitespace-pre min-w-max">
            Maximize  &Sigma; y_e&NewLine;
            Subject to:  &Sigma; y_e &le; c_v   &forall; v &isin; V (sum over edges incident to v)&NewLine;
                         y_e &ge; 0        &forall; e &isin; E
          </p>
        </div>

        <h2 className="text-2xl font-semibold mb-4 mt-8 text-white">Algorithm Intuition</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          The algorithm raises dual variables <span className="font-mono text-primary-300">y_e</span> (edge charges) uniformly or arbitrarily for uncovered edges. As <span className="font-mono text-primary-300">y_e</span> grows, it places "stress" on the incident vertices. Once the total stress on a vertex equals its cost <span className="font-mono text-primary-300">c_v</span>, the vertex goes "tight".
        </p>
        <p className="mb-4 leading-relaxed text-gray-300">
          We add the tight vertex to our Vertex Cover <span className="font-mono text-primary-300">C</span> and freeze all its incident edges (they are now covered, so we stop raising their <span className="font-mono text-primary-300">y_e</span>). This process continues until all edges are covered.
        </p>
        <div className="mt-8 p-4 bg-success-500/10 border border-success-500/20 rounded-lg text-success-300">
          <strong>Theorem:</strong> The primal-dual algorithm for Vertex Cover yields a 2-approximation. The cost of the chosen cover is at most twice the value of the dual solution constructed (which is a lower bound on the optimal primal solution).
        </div>

        <div className="w-full h-px bg-surfaceBorder my-12" />

        <h2 className="text-2xl font-semibold mb-4 mt-8 text-white">The Set Cover Problem</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          Given a universe of elements <span className="font-mono text-primary-300">E</span> and a family of subsets <span className="font-mono text-primary-300">S = &#123;S_1, ..., S_m&#125;</span> where each subset has a cost <span className="font-mono text-primary-300">c(S) &ge; 0</span>, the goal is to find a minimum-cost collection of sets from <span className="font-mono text-primary-300">S</span> that cover all elements in <span className="font-mono text-primary-300">E</span>. Visualized as a Bipartite Graph, <span className="font-mono text-primary-300">Sets</span> are top nodes and <span className="font-mono text-primary-300">Elements</span> are bottom nodes.
        </p>

        <div className="bg-surface/50 border border-surfaceBorder rounded-lg p-6 mb-8 mt-4 overflow-x-auto">
          <h3 className="text-lg font-mono mb-2 text-warning-400">Primal (LP)</h3>
          <p className="text-sm font-mono text-gray-400 mb-4 whitespace-pre min-w-max">
            Minimize  &Sigma; c_S &middot; x_S&NewLine;
            Subject to:  &Sigma;_&#123;S: e &isin; S&#125; x_S &ge; 1   &forall; e &isin; E&NewLine;
                         x_S &ge; 0               &forall; S &isin; S
          </p>

          <h3 className="text-lg font-mono mb-2 text-warning-400 mt-6">Dual (LP)</h3>
          <p className="text-sm font-mono text-gray-400 whitespace-pre min-w-max">
            Maximize  &Sigma; y_e&NewLine;
            Subject to:  &Sigma;_&#123;e &isin; S&#125; y_e &le; c_S   &forall; S &isin; S&NewLine;
                         y_e &ge; 0              &forall; e &isin; E
          </p>
        </div>

        <h2 className="text-2xl font-semibold mb-4 mt-8 text-white">Set Cover Algorithm Intuition</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          Instead of raising dual variables on edges, we raise dual variables <span className="font-mono text-primary-300">y_e</span> directly on the <strong>uncovered elements</strong>. As an element&apos;s dual variable grows, it 'charges' every Set that contains it.
        </p>
        <p className="mb-4 leading-relaxed text-gray-300">
          Once the total charge a Set <span className="font-mono text-primary-300">S</span> receives from its elements hits its cost <span className="font-mono text-primary-300">c_S</span>, the Set goes 'tight'. We immediately add this tight Set to our Cover, and <strong>freeze</strong> all elements contained within it (they are now covered, so we stop raising their <span className="font-mono text-primary-300">y_e</span>). The algorithm terminates when all elements are covered.
        </p>
        <div className="mt-8 mb-16 p-4 bg-success-500/10 border border-success-500/20 rounded-lg text-success-300">
          <strong>Theorem:</strong> The primal-dual algorithm for Set Cover yields an f-approximation, where <span className="font-mono">f</span> is the maximum frequency of any element (the maximum number of sets any single element belongs to).
        </div>
      </div>
    </div>
  );
};

export default TheoryPanel;
