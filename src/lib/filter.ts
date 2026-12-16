import type { Priority, Task } from '../types';

export interface TaskFilter {
  query: string;
  priority: Priority | 'all';
  tag: string | null;
}

export const EMPTY_FILTER: TaskFilter = { query: '', priority: 'all', tag: null };

export function filterTasks(tasks: Task[], f: TaskFilter): Task[] {
  const q = f.query.trim().toLowerCase();
  return tasks.filter((t) => {
    if (f.priority !== 'all' && t.priority !== f.priority) return false;
    if (f.tag && !t.tags.includes(f.tag)) return false;
    if (q && !`${t.title} ${t.description} ${t.tags.join(' ')}`.toLowerCase().includes(q))
      return false;
    return true;
  });
}

export function allTags(tasks: Task[]): string[] {
  return [...new Set(tasks.flatMap((t) => t.tags))].sort();
}
