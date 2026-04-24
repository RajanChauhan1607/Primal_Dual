import { Moon, X, ChevronDown } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab, onCustomExample, activeAlgorithm, onAlgorithmChange }) => {
  return (
    <nav className="h-14 glass-panel border-b border-t-0 border-x-0 border-surfaceBorder flex items-center justify-between px-6 z-10 relative">
      <div className="flex items-center space-x-8">
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-blue-400">
          Primal-Dual Visualizer
        </h1>
        <div className="hidden md:flex space-x-6 text-sm font-medium text-gray-400">
          <button 
            onClick={() => setActiveTab('visualizer')} 
            className={`transition-colors duration-200 ${activeTab === 'visualizer' ? 'text-white border-b-2 border-primary-500 pb-1' : 'hover:text-gray-200'}`}>
            Visualizer
          </button>
          <button 
            onClick={() => setActiveTab('theory')} 
            className={`transition-colors duration-200 ${activeTab === 'theory' ? 'text-white border-b-2 border-primary-500 pb-1' : 'hover:text-gray-200'}`}>
            Theory
          </button>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        {activeTab === 'visualizer' && (
          <div className="flex items-center space-x-3 mr-2">
            <select
              value={activeAlgorithm}
              onChange={(e) => onAlgorithmChange(e.target.value)}
              className="bg-surface border border-surfaceBorder text-gray-300 text-xs font-semibold rounded-md px-3 py-1.5 outline-none focus:border-primary-500 cursor-pointer"
            >
              <option value="vertex-cover">Vertex Cover</option>
              <option value="set-cover">Set Cover</option>
            </select>
            
            <button 
              onClick={onCustomExample}
              className="text-xs font-semibold px-3 py-1.5 bg-primary-500/20 text-primary-400 border border-primary-500/30 rounded hover:bg-primary-500/30 transition-colors"
            >
              Custom Example
            </button>
          </div>
        )}
        <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-all duration-200">
          <Moon size={18} />
        </button>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-all duration-200">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
            <path d="M9 18c-4.51 2-5-2-7-2"></path>
          </svg>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
