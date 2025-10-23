import React from 'react';
import { Task } from '../types';
import { ListTreeIcon } from './Icons';

interface TCBViewerProps {
  task: Task | null;
}

const TCBViewer: React.FC<TCBViewerProps> = ({ task }) => {
  return (
    <div className="bg-slate-800/50 p-4 rounded-lg backdrop-blur-sm w-full shadow-lg border border-slate-700 min-h-[160px]">
      <h3 className="text-lg font-bold text-slate-300 mb-3 flex items-center gap-2">
        <ListTreeIcon className="w-5 h-5 text-cyan-400" />
        任务控制块 (TCB) 查看器
      </h3>
      {task ? (
        <div className="font-mono text-sm text-slate-300 bg-slate-900/70 p-4 rounded-md">
          <div><span className="text-sky-400">TaskHandle_t</span> <span className="text-slate-400">pxTCB</span> = <span className="text-amber-300">{task.tcbAddress}</span>;</div>
          <div><span className="text-slate-400">pxTCB-&gt;pcTaskName</span> = <span className="text-amber-300">"{task.name}"</span>;</div>
          <div><span className="text-slate-400">pxTCB-&gt;uxPriority</span> = <span className="text-purple-400">{task.priority}</span>;</div>
          <div><span className="text-slate-400">pxTCB-&gt;eState</span> = <span className="text-green-400">e{task.state}</span>;</div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-24 text-slate-500">
          点击一个TCB以查看其详细信息
        </div>
      )}
    </div>
  );
};

export default TCBViewer;
