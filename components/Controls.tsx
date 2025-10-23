import React from 'react';
import { PlayIcon, PauseIcon, RefreshCwIcon } from './Icons';
import { SIMULATION_SPEEDS } from '../constants';

interface ControlsProps {
  isRunning: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  speed: string;
  onSpeedChange: (speed: string) => void;
}

const Controls: React.FC<ControlsProps> = ({ isRunning, onPlayPause, onReset, speed, onSpeedChange }) => {
  return (
    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700 flex items-center justify-between shadow-lg flex-shrink-0">
      <div className="flex items-center gap-3">
        <button onClick={onReset} className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 transition text-slate-300" title="Reset Simulation">
          <RefreshCwIcon className="w-5 h-5" />
        </button>
        <button onClick={onPlayPause} className="p-3 rounded-full bg-cyan-500 hover:bg-cyan-400 transition text-white shadow-md">
          {isRunning ? <PauseIcon className="w-6 h-6" /> : <PlayIcon className="w-6 h-6" />}
        </button>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-slate-400">速度:</span>
        {Object.keys(SIMULATION_SPEEDS).map(speedKey => (
          <button
            key={speedKey}
            onClick={() => onSpeedChange(speedKey)}
            className={`px-3 py-1 text-sm rounded-md transition ${
              speed === speedKey
                ? 'bg-cyan-500 text-white font-semibold'
                : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
            }`}
          >
            {speedKey}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Controls;
