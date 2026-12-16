import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Priority, Status, Task } from '../types';
import { seedTasks } from './seed';

export interface NewTask {
  title: string;
  description?: string;
  priority?: Priority;
  tags?: string[];
  status?: Status;
}

interface TaskState {
  tasks: Task[];
  add: (input: NewTask) => Task;
  update: (id: string, patch: Partial<Omit<Task, 'id' | 'createdAt'>>) => void;
  move: (id: string, status: Status, beforeId?: string | null) => void;
  remove: (id: string) => void;
  clearDone: () => void;
  reset: () => void;
}

const newId = () =>
  globalThis.crypto?.randomUUID?.() ??
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

function withStatus(task: Task, status: Status): Task {
  if (task.status === status) return task;
  return {
    ...task,
    status,
    completedAt: status === 'done' ? Date.now() : undefined,
  };
}

export const useTasks = create<TaskState>()(
  persist(
    (set) => ({
      tasks: seedTasks(),

      add: (input) => {
        const status = input.status ?? 'todo';
        const task: Task = {
          id: newId(),
          title: input.title.trim(),
          description: input.description?.trim() ?? '',
          priority: input.priority ?? 'medium',
          tags: input.tags ?? [],
          status,
          createdAt: Date.now(),
          completedAt: status === 'done' ? Date.now() : undefined,
        };
        set((s) => ({ tasks: [...s.tasks, task] }));
        return task;
      },

      update: (id, patch) =>
        set((s) => ({
          tasks: s.tasks.map((t) => {
            if (t.id !== id) return t;
            const { status, ...rest } = patch;
            const next = { ...t, ...rest };
            return status ? withStatus(next, status) : next;
          }),
        })),

      // Moves a task into `status`, placed right before `beforeId` (or at the end).
      move: (id, status, beforeId = null) =>
        set((s) => {
          const task = s.tasks.find((t) => t.id === id);
          if (!task || id === beforeId) return s;
          const rest = s.tasks.filter((t) => t.id !== id);
          const moved = withStatus(task, status);
          const at = beforeId ? rest.findIndex((t) => t.id === beforeId) : -1;
          if (at === -1) return { tasks: [...rest, moved] };
          return { tasks: [...rest.slice(0, at), moved, ...rest.slice(at)] };
        }),

      remove: (id) => set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),
      clearDone: () => set((s) => ({ tasks: s.tasks.filter((t) => t.status !== 'done') })),
      reset: () => set({ tasks: seedTasks() }),
    }),
    { name: 'flowboard.tasks', version: 1 },
  ),
);
