import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';

interface EventLogProps {
  logs: LogEntry[];
}

const EventLog: React.FC<EventLogProps> = ({ logs }) => {
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 flex flex-col h-[400px] shadow-lg">
      <h3 className="text-lg font-bold text-slate-300 mb-3 text-center flex-shrink-0">
        事件日志
      </h3>
      <div ref={logContainerRef} className="overflow-y-auto flex-grow bg-slate-900/50 p-2 rounded-md">
        <ul className="space-y-1">
          {logs.map((log, index) => (
            <li key={index} className="font-mono text-xs text-slate-400 flex">
              <span className="text-slate-500 w-10 flex-shrink-0">[{log.tick}]</span>
              <span className="flex-grow">{log.message}</span>
            </li>
          ))}
           {logs.length === 0 && (
            <div className="w-full text-center text-slate-500 h-full flex items-center justify-center">
                点击播放开始仿真
            </div>
        )}
        </ul>
      </div>
    </div>
  );
};

export default EventLog;
