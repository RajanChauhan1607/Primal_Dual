import React from 'react';
import { Play, Pause, SkipForward, SkipBack, RotateCcw } from 'lucide-react';

const ControlPanel = ({ isPlaying, onPlayPause, onNext, onPrev, onReset, currentStep, totalSteps, speed, onSpeedChange }) => {
  return (
    <div className="h-20 glass-panel border-t border-b-0 border-x-0 border-surfaceBorder flex items-center justify-between px-6 z-10 relative mt-auto">
      
      {/* Playback Controls */}
      <div className="flex items-center space-x-4">
        <button 
          onClick={onPrev}
          disabled={currentStep === 0}
          className={`p-2 rounded-md transition-all duration-200 ${currentStep === 0 ? 'text-gray-600 cursor-not-allowed' : 'text-gray-300 hover:bg-white/10 hover:text-white'}`}
        >
          <SkipBack size={20} />
        </button>
        
        <button 
          onClick={onPlayPause}
          className="p-3 bg-primary-500 hover:bg-blue-400 text-white rounded-full shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-200"
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </button>
        
        <button 
          onClick={onNext}
          disabled={currentStep === totalSteps}
          className={`p-2 rounded-md transition-all duration-200 ${currentStep === totalSteps ? 'text-gray-600 cursor-not-allowed' : 'text-gray-300 hover:bg-white/10 hover:text-white'}`}
        >
          <SkipForward size={20} />
        </button>
        
        <button 
          onClick={onReset}
          className="p-2 ml-2 text-gray-400 hover:bg-white/5 hover:text-danger-500 rounded-md transition-all duration-200"
        >
          <RotateCcw size={18} />
        </button>
      </div>

      {/* Progress Info */}
      <div className="flex-1 max-w-md mx-8 flex flex-col justify-center">
        <div className="flex justify-between text-xs font-medium text-gray-400 mb-2">
          <span>Step {currentStep}</span>
          <span>{totalSteps} Steps</span>
        </div>
        <div className="w-full bg-surfaceBorder rounded-full h-1.5 overflow-hidden">
          <div 
            className="bg-primary-500 h-1.5 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-300 ease-out" 
            style={{ width: `${totalSteps > 0 ? (currentStep / totalSteps) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/* Speed Control */}
      <div className="flex items-center space-x-3 text-sm text-gray-300">
        <span className="font-medium">Speed:</span>
        <input 
          type="range" 
          min="0.5" 
          max="2" 
          step="0.5" 
          value={speed}
          onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
          className="w-24 accent-primary-500"
        />
        <span className="w-8 text-right font-mono">{speed}x</span>
      </div>
      
    </div>
  );
};

export default ControlPanel;
