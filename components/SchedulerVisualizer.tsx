import React from 'react';
import { Task, TaskState } from '../types';
import TCB from './TaskCard';

interface SchedulerVisualizerProps {
  tasks: Task[];
  tick: number;
}

const SchedulerVisualizer: React.FC<SchedulerVisualizerProps> = ({ tasks, tick }) => {
  const runningTask = tasks.find(t => t.state === TaskState.RUNNING);
  const idleTask: Task = {
      id: 'idle',
      name: 'Idle Task',
      priority: -1,
      state: TaskState.RUNNING,
      tcbAddress: '0x0000',
  }

  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 flex flex-col items-center gap-4 shadow-lg">
      <div className='text-center'>
        <h3 className="text-lg font-bold text-slate-300">CPU Core</h3>
        <span className="font-mono text-cyan-400 text-sm">System Tick: {tick}</span>
      </div>
      <div className="w-48 h-28 flex items-center justify-center bg-slate-900/50 rounded-lg p-2 border border-slate-700">
        <TCB 
            task={runningTask || idleTask}
            onSelect={() => {}}
            isSelected={false}
        />
      </div>
    </div>
  );
};

export default SchedulerVisualizer;
