
import React from 'react';
import { Task, TaskState, ReadyLists } from '../types';
import TaskList from './TaskList';
import { ListTreeIcon } from './Icons';

interface PriorityListsVisualizerProps {
  tasks: Task[];
  maxPriorities: number;
  topReadyPriority: number;
  onTaskSelect: (task: Task) => void;
  selectedTaskId: string | null;
}

const PriorityListsVisualizer: React.FC<PriorityListsVisualizerProps> = ({
  tasks,
  maxPriorities,
  topReadyPriority,
  onTaskSelect,
  selectedTaskId,
}) => {
  const readyLists: ReadyLists = {};
  
  const allReadyTasks = tasks.filter(task => task.state === TaskState.READY);

  allReadyTasks.forEach(task => {
    if (!readyLists[task.priority]) {
      readyLists[task.priority] = [];
    }
    readyLists[task.priority].push(task);
  });
  
  const prioritiesWithTasks = Object.keys(readyLists)
    .map(p => parseInt(p, 10))
    .sort((a, b) => b - a);

  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 shadow-lg flex flex-col h-full">
      <h3 className="text-lg font-bold text-slate-300 mb-3 flex items-center gap-2 flex-shrink-0">
        <ListTreeIcon className="w-5 h-5 text-cyan-400" />
        就绪链表数组 (pxReadyTasksLists)
      </h3>
      <div className="overflow-y-auto flex-grow pr-2 -mr-2">
        {allReadyTasks.length > 0 ? (
          <div className="space-y-2">
            {prioritiesWithTasks.map(priority => {
              const tasksInList = readyLists[priority];
              const isTopPriority = priority === topReadyPriority;

              return (
                <div key={priority} className={`p-2 rounded-md transition-all duration-300 ${isTopPriority ? 'bg-cyan-500/20 border border-cyan-500' : 'bg-slate-900/50 border border-transparent'}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`font-mono text-xs px-2 py-0.5 rounded ${isTopPriority ? 'bg-cyan-500 text-white' : 'bg-slate-700 text-slate-300'}`}>
                      P:{priority}
                    </span>
                    <div className="w-full h-px bg-slate-700"></div>
                  </div>
                  <TaskList 
                      tasks={tasksInList}
                      onTaskSelect={onTaskSelect}
                      selectedTaskId={selectedTaskId}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-500">
            没有就绪的任务
          </div>
        )}
      </div>
    </div>
  );
};

export default PriorityListsVisualizer;
