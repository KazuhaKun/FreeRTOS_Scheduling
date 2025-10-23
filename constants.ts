import { Task, TaskState } from './types';

export const MAX_PRIORITIES = 56;
export const TIME_SLICE_TICKS = 3;

export const SIMULATION_SPEEDS: { [key: string]: number } = {
  '1x': 1,
  '2x': 2,
  '4x': 4,
};
export const DEFAULT_SPEED = '2x';

export const TASK_COLORS = [
  'bg-red-500',   // HP Task
  'bg-sky-500',   // NP Task 1
  'bg-blue-500',  // NP Task 2
  'bg-indigo-500',// NP Task 3
  'bg-purple-500',
  'bg-pink-500',
  'bg-teal-500',
];

export const INITIAL_TASKS: Task[] = [
  { id: 't1', name: 'HP Task', priority: 25, state: TaskState.READY, tcbAddress: '0x1001' },
  { id: 't2', name: 'NP Task 1', priority: 24, state: TaskState.READY, tcbAddress: '0x2001' },
  { id: 't3', name: 'NP Task 2', priority: 24, state: TaskState.READY, tcbAddress: '0x2002' },
  { id: 't4', name: 'NP Task 3', priority: 24, state: TaskState.READY, tcbAddress: '0x2003' },
];
