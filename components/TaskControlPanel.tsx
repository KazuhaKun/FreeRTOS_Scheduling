import React from 'react';
import { Task, TaskState } from '../types';
import { SuspendIcon, ResumeIcon } from './Icons';

interface TaskControlPanelProps {
  tasks: Task[];
  onToggleSuspend: (taskId: string) => void;
}

const TaskControlPanel: React.FC<TaskControlPanelProps> = ({ tasks, onToggleSuspend }) => {
  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 shadow-lg">
      <h3 className="text-lg font-bold text-slate-300 mb-3 text-center">
        任务控制面板
      </h3>
      <div className="space-y-2">
        {tasks.map(task => {
          const isSuspended = task.state === TaskState.SUSPENDED;
          return (
            <div key={task.id} className="flex items-center justify-between bg-slate-900/50 p-2 rounded-md">
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${task.state === TaskState.RUNNING ? 'bg-green-500' : task.state === TaskState.READY ? 'bg-sky-500' : 'bg-slate-500'}`}></span>
                <span className="font-semibold text-slate-200">{task.name}</span>
                <span className="text-xs text-slate-400">(P: {task.priority})</span>
              </div>
              <button
                onClick={() => onToggleSuspend(task.id)}
                className={`p-1.5 rounded-full transition ${isSuspended ? 'bg-green-500/20 hover:bg-green-500/40 text-green-400' : 'bg-amber-500/20 hover:bg-amber-500/40 text-amber-400'}`}
                title={isSuspended ? 'Resume Task' : 'Suspend Task'}
              >
                {isSuspended ? <ResumeIcon className="w-4 h-4" /> : <SuspendIcon className="w-4 h-4" />}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TaskControlPanel;
