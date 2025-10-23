import React from 'react';
import { Task, TaskState } from '../types';

interface TCBProps {
  task: Task;
  onSelect: () => void;
  isSelected: boolean;
}

const TCB: React.FC<TCBProps> = ({ task, onSelect, isSelected }) => {
  const stateStyles: { [key in TaskState]: string } = {
    [TaskState.RUNNING]: 'bg-green-500/20 border-green-500 text-green-300',
    [TaskState.READY]: 'bg-sky-500/10 border-sky-600 text-sky-300',
    [TaskState.DELAYED]: 'bg-amber-500/10 border-amber-600 text-amber-300',
    [TaskState.SUSPENDED]: 'bg-slate-600/20 border-slate-600 text-slate-400 opacity-70',
  };

  const selectedStyles = isSelected ? 'ring-2 ring-cyan-400 shadow-lg shadow-cyan-500/30' : 'ring-1 ring-transparent';

  return (
    <div 
      onClick={onSelect}
      className={`relative w-40 h-24 p-3 rounded-md border flex flex-col justify-between transition-all duration-300 ease-in-out transform hover:-translate-y-1 cursor-pointer ${stateStyles[task.state]} ${selectedStyles}`}
    >
      <div className="flex justify-between items-start">
        <span className="font-bold text-md text-slate-100">{task.name}</span>
        <span className="text-xs font-mono px-1.5 py-0.5 bg-slate-700/50 rounded">{task.tcbAddress}</span>
      </div>
      <div className="flex justify-between items-end">
        <span className="text-xs font-semibold uppercase">{task.state}</span>
        <span className="text-xs font-mono font-bold text-slate-400">P: {task.priority}</span>
      </div>
      {task.state === TaskState.RUNNING && (
        <div className="absolute bottom-1 left-1 right-1 h-1 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 transition-all duration-200" style={{ width: `${((task.timeSlice || 0) / 3) * 100}%`}}></div>
        </div>
      )}
    </div>
  );
};

export default TCB;
