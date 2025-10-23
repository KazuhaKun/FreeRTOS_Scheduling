import React from 'react';
import { Task } from '../types';
import TCB from './TaskCard';

interface TaskListProps {
  tasks: Task[];
  onTaskSelect: (task: Task) => void;
  selectedTaskId: string | null;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onTaskSelect, selectedTaskId }) => {
  return (
    <div className="flex flex-wrap items-center gap-x-10 gap-y-4 px-4 py-2">
      {tasks.map((task, index) => (
        <div key={task.id} className="relative flex items-center">
          <TCB 
            task={task} 
            onSelect={() => onTaskSelect(task)}
            isSelected={task.id === selectedTaskId}
          />
          {index < tasks.length - 1 && (
            <div className="absolute left-full top-1/2 -translate-y-1/2 w-10 h-0.5 bg-slate-500 ml-1">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-slate-500 transform rotate-45"></div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default TaskList;
