export enum TaskState {
  RUNNING = 'RUNNING',
  READY = 'READY',
  DELAYED = 'DELAYED',
  SUSPENDED = 'SUSPENDED',
}

export interface Task {
  id: string;
  name: string;
  priority: number;
  state: TaskState;
  tcbAddress: string;
  delayUntil?: number; // Absolute tick value when the delay ends
  timeSlice?: number;  // Ticks remaining in the current time slice
}

export type ReadyLists = {
  [priority: number]: Task[];
};

export interface TimelineEntry {
  tick: number;
  taskName: string;
  taskColor: string;
}

export interface LogEntry {
  tick: number;
  message: string;
  taskId?: string;
}
