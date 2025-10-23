import React from 'react';
import { TimelineEntry } from '../types';

interface TimelineProps {
  timeline: TimelineEntry[];
  timelineRef: React.RefObject<HTMLDivElement>;
}

const Timeline: React.FC<TimelineProps> = ({ timeline, timelineRef }) => {
  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
      <h3 className="text-lg font-semibold text-slate-300 mb-4">CPU 时间轴</h3>
      <div 
        ref={timelineRef}
        className="flex overflow-x-auto pb-3 gap-1 bg-slate-900/50 p-2 rounded-md"
        style={{ scrollbarWidth: 'thin' }}
      >
        {timeline.map((entry) => (
          <div key={entry.tick} className="flex flex-col items-center flex-shrink-0 w-20">
            <div className={`w-full h-10 rounded flex items-center justify-center text-white font-bold text-sm ${entry.taskColor}`}>
              {entry.taskName}
            </div>
            <span className="mt-1 text-xs text-slate-400 font-mono">{entry.tick}</span>
          </div>
        ))}
         {timeline.length === 0 && (
            <div className="w-full text-center text-slate-500">仿真开始后，这里将显示CPU执行情况</div>
        )}
      </div>
    </div>
  );
};

export default Timeline;
