import React from 'react';
import { Task, TaskState } from '../types';
import TCB from './TaskCard';

interface BlockedListsVisualizerProps {
  tasks: Task[];
  onTaskSelect: (task: Task) => void;
  selectedTaskId: string | null;
}

const BlockedList: React.FC<{title: string, tasks: Task[], onTaskSelect: (task: Task) => void, selectedTaskId: string | null}> = ({title, tasks, onTaskSelect, selectedTaskId}) => (
    <div>
        <h4 className="text-md font-semibold text-slate-400 mb-2 border-b border-slate-700 pb-1">{title}</h4>
        {tasks.length > 0 ? (
            <div className="flex flex-col gap-2 p-2">
                {tasks.map(task => (
                    <TCB 
                        key={task.id} 
                        task={task} 
                        onSelect={() => onTaskSelect(task)} 
                        isSelected={task.id === selectedTaskId}
                    />
                ))}
            </div>
        ) : (
            <div className="px-2 py-4 text-center text-slate-600 text-sm">链表为空</div>
        )}
    </div>
);


const BlockedListsVisualizer: React.FC<BlockedListsVisualizerProps> = ({ tasks, onTaskSelect, selectedTaskId }) => {
  const delayedTasks = tasks.filter(t => t.state === TaskState.DELAYED);
  const suspendedTasks = tasks.filter(t => t.state === TaskState.SUSPENDED);

  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 min-h-[160px]">
      <h3 className="text-lg font-bold text-slate-300 mb-3 text-center">
        阻塞/挂起链表
      </h3>
      <div className="space-y-4">
        <BlockedList 
            title="延时链表 (xDelayedTaskList)" 
            tasks={delayedTasks}
            onTaskSelect={onTaskSelect}
            selectedTaskId={selectedTaskId}
        />
        <BlockedList 
            title="挂起链表 (xSuspendedTaskList)" 
            tasks={suspendedTasks}
            onTaskSelect={onTaskSelect}
            selectedTaskId={selectedTaskId}
        />
      </div>
    </div>
  );
};

export default BlockedListsVisualizer;