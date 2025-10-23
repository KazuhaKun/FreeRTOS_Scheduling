import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Task, TaskState, TimelineEntry, LogEntry } from './types';
import { INITIAL_TASKS, MAX_PRIORITIES, TASK_COLORS, TIME_SLICE_TICKS, SIMULATION_SPEEDS, DEFAULT_SPEED } from './constants';
import PriorityListsVisualizer from './components/PriorityListsVisualizer';
import TCBViewer from './components/TCBViewer';
import Timeline from './components/Timeline';
import BlockedListsVisualizer from './components/BlockedListsVisualizer';
import SchedulerVisualizer from './components/SchedulerVisualizer';
import Controls from './components/Controls';
import EventLog from './components/EventLog';
import TaskControlPanel from './components/TaskControlPanel';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => JSON.parse(JSON.stringify(INITIAL_TASKS)));
  const [tick, setTick] = useState(0);
  const [topReadyPriority, setTopReadyPriority] = useState(-1);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [timeline, setTimeline] = useState<TimelineEntry[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(DEFAULT_SPEED);
  
  const timerRef = useRef<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const addLog = useCallback((message: string, currentTick: number, taskId?: string) => {
    setLogs(prev => [...prev, { tick: currentTick, message, taskId }]);
  }, []);
  
  const simulationLoop = useCallback(() => {
    const currentTick = tick + 1;
    let newTasks = JSON.parse(JSON.stringify(tasks)) as Task[];
    let logsForTick: { message: string, taskId?: string }[] = [];
    const log = (message: string, taskId?: string) => logsForTick.push({ message, taskId });

    const runningTask = newTasks.find(t => t.state === TaskState.RUNNING);
    
    // 1. Update task states based on time
    newTasks.forEach(task => {
        if (task.state === TaskState.DELAYED && task.delayUntil !== undefined && currentTick >= task.delayUntil) {
            task.state = TaskState.READY;
            delete task.delayUntil;
            log(`Task '${task.name}' delay ended. Moved to Ready list.`, task.id);
        }
    });

    if (runningTask) {
        runningTask.timeSlice = (runningTask.timeSlice ?? TIME_SLICE_TICKS) - 1;
    }
    
    // 2. Determine if a reschedule is needed
    const highestPriorityReady = newTasks
        .filter(t => t.state === TaskState.READY)
        .reduce((max, t) => Math.max(max, t.priority), -1);

    const needsReschedule = 
        !runningTask || // CPU was idle
        (runningTask && highestPriorityReady > runningTask.priority) || // Preemption
        (runningTask && runningTask.timeSlice <= 0) || // Time slice ended
        (runningTask && runningTask.state !== TaskState.RUNNING); // Running task was suspended/delayed

    if (needsReschedule) {
        if (runningTask) {
            // Move current task out of running state
            if (runningTask.state === TaskState.RUNNING) { // Avoid changing if it was suspended/delayed
                runningTask.state = TaskState.READY;
                log(`Task '${runningTask.name}' moved to Ready list.`, runningTask.id);
                // Move to end of its priority queue for round-robin
                const samePriority = newTasks.filter(t => t.priority === runningTask.priority && t.id !== runningTask.id);
                newTasks = [...samePriority, ...newTasks.filter(t => t.priority !== runningTask.priority), runningTask];
            }
        }

        // 3. Find next task to run
        const newHighestPriority = newTasks
            .filter(t => t.state === TaskState.READY)
            .reduce((max, t) => Math.max(max, t.priority), -1);
        
        setTopReadyPriority(newHighestPriority);

        if (newHighestPriority !== -1) {
            const nextTask = newTasks.find(t => t.state === TaskState.READY && t.priority === newHighestPriority);
            if (nextTask) {
                if(runningTask && nextTask.priority > runningTask.priority) {
                    log(`PREEMPTION: Task '${nextTask.name}' (P:${nextTask.priority}) is preempting '${runningTask.name}' (P:${runningTask.priority}).`, nextTask.id);
                } else if (!runningTask) {
                    log(`Scheduler: Starting Task '${nextTask.name}' (P:${nextTask.priority}).`, nextTask.id);
                } else {
                    log(`Scheduler: Switching to Task '${nextTask.name}' (P:${nextTask.priority}).`, nextTask.id);
                }
                nextTask.state = TaskState.RUNNING;
                nextTask.timeSlice = TIME_SLICE_TICKS;
            }
        }
    }

    // 4. Update timeline with whatever is running now
    const finalRunningTask = newTasks.find(t => t.state === TaskState.RUNNING);
    const colorIndex = finalRunningTask ? parseInt(finalRunningTask.id.replace('t', '')) - 1 : -1;
    setTimeline(prev => [...prev, { 
        tick: currentTick, 
        taskName: finalRunningTask?.name ?? 'Idle', 
        taskColor: finalRunningTask ? TASK_COLORS[colorIndex % TASK_COLORS.length] : 'bg-slate-600'
    }]);

    setTasks(newTasks);
    setTick(currentTick);
    if(logsForTick.length > 0) {
        setLogs(prev => [...prev, ...logsForTick.map(l => ({...l, tick: currentTick}))]);
    }

  }, [tick, tasks]);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = window.setTimeout(simulationLoop, 1000 / SIMULATION_SPEEDS[speed]);
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [isRunning, simulationLoop, speed]);

  useEffect(() => {
    if (timelineRef.current) {
        timelineRef.current.scrollLeft = timelineRef.current.scrollWidth;
    }
  }, [timeline]);

  const handleReset = () => {
    setIsRunning(false);
    setTick(0);
    setTasks(JSON.parse(JSON.stringify(INITIAL_TASKS)));
    setTimeline([]);
    setLogs([]);
    setSelectedTaskId(null);
    setTopReadyPriority(INITIAL_TASKS.filter(t=>t.state === TaskState.READY).reduce((max, t) => Math.max(max, t.priority), -1));
  };
  
  const handleToggleSuspend = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const isSuspending = task.state !== TaskState.SUSPENDED;
    addLog(
        `USER: ${isSuspending ? 'Suspended' : 'Resumed'} Task '${task.name}'.`,
        tick,
        taskId
    );

    setTasks(prev => prev.map(t => {
        if (t.id === taskId) {
            return { ...t, state: isSuspending ? TaskState.SUSPENDED : TaskState.READY };
        }
        return t;
    }));
  };
  
  // Example of vTaskDelay simulation
  const handleDelayTask = (taskId: string, delay: number) => {
      addLog(`Task '${tasks.find(t=>t.id===taskId)?.name}' called vTaskDelay(${delay}).`, tick, taskId);
      setTasks(prev => prev.map(t => {
          if (t.id === taskId) {
              return { ...t, state: TaskState.DELAYED, delayUntil: tick + delay };
          }
          return t;
      }));
  }
  
  // Simulate HP task delaying itself
  useEffect(() => {
      const hpTask = tasks.find(t => t.id === 't1' && t.state === TaskState.RUNNING);
      if(hpTask && tick > 0 && tick % 15 === 0) { // Every 15 ticks, if running, it delays itself
          handleDelayTask('t1', 10);
      }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick, tasks]);

  const selectedTask = tasks.find(task => task.id === selectedTaskId) || null;

  return (
    <div className="bg-slate-900 text-slate-100 min-h-screen font-sans p-4 flex flex-col">
      <header className="text-center mb-4 flex-shrink-0">
        <h1 className="text-4xl font-bold text-cyan-400">FreeRTOS 调度器可视化工具</h1>
        <p className="text-slate-400">一个交互式沙盒，用于探索具有挂起/恢复功能的抢占式调度</p>
      </header>
      
      <div className="flex-grow flex flex-col gap-4">
        <Controls 
            isRunning={isRunning}
            onPlayPause={() => setIsRunning(!isRunning)}
            onReset={handleReset}
            speed={speed}
            onSpeedChange={setSpeed}
        />

        <main className="grid grid-cols-1 xl:grid-cols-3 gap-4 flex-grow">
            {/* Left Column */}
            <div className="xl:col-span-1">
                <PriorityListsVisualizer 
                    tasks={tasks}
                    maxPriorities={MAX_PRIORITIES}
                    topReadyPriority={topReadyPriority}
                    onTaskSelect={(task) => setSelectedTaskId(task.id)}
                    selectedTaskId={selectedTaskId}
                />
            </div>

            {/* Center Column */}
            <div className="xl:col-span-1 flex flex-col gap-4">
                <SchedulerVisualizer tasks={tasks} tick={tick} />
                <TCBViewer task={selectedTask} />
                <TaskControlPanel tasks={tasks} onToggleSuspend={handleToggleSuspend}/>
            </div>

            {/* Right Column */}
            <div className="xl:col-span-1 flex flex-col gap-4">
                <BlockedListsVisualizer tasks={tasks} onTaskSelect={(task) => setSelectedTaskId(task.id)} selectedTaskId={selectedTaskId} />
                <EventLog logs={logs} />
            </div>
        </main>
        
        <div className="flex-shrink-0">
          <Timeline timeline={timeline} timelineRef={timelineRef} />
        </div>
      </div>
    </div>
  );
};

export default App;
