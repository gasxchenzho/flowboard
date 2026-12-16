import { STATUSES, type Status, type Task } from '../types';

const DAY = 24 * 60 * 60 * 1000;

export interface DayCount {
  date: string; // YYYY-MM-DD (local)
  count: number;
}

export interface BoardStats {
  total: number;
  byStatus: Record<Status, number>;
  completionRate: number; // 0..1
  highOpen: number;
  completedPerDay: DayCount[];
  avgLeadTimeHours: number | null;
}

export function localDate(ts: number): string {
  const d = new Date(ts);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function computeStats(tasks: Task[], now = Date.now(), days = 7): BoardStats {
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0])) as Record<Status, number>;
  for (const t of tasks) byStatus[t.status]++;

  const buckets = new Map<string, number>();
  for (let i = days - 1; i >= 0; i--) buckets.set(localDate(now - i * DAY), 0);

  const leadTimes: number[] = [];
  for (const t of tasks) {
    if (t.status !== 'done' || t.completedAt === undefined) continue;
    const key = localDate(t.completedAt);
    if (buckets.has(key)) buckets.set(key, (buckets.get(key) ?? 0) + 1);
    leadTimes.push(t.completedAt - t.createdAt);
  }

  return {
    total: tasks.length,
    byStatus,
    completionRate: tasks.length ? byStatus.done / tasks.length : 0,
    highOpen: tasks.filter((t) => t.priority === 'high' && t.status !== 'done').length,
    completedPerDay: [...buckets].map(([date, count]) => ({ date, count })),
    avgLeadTimeHours: leadTimes.length
      ? leadTimes.reduce((a, b) => a + b, 0) / leadTimes.length / 3_600_000
      : null,
  };
}
