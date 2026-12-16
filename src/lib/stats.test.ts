import { computeStats, localDate } from './stats';
import type { Task } from '../types';

const HOUR = 3_600_000;
const now = new Date(2026, 5, 10, 12).getTime();

const task = (over: Partial<Task>): Task => ({
  id: Math.random().toString(),
  title: 't',
  description: '',
  status: 'todo',
  priority: 'medium',
  tags: [],
  createdAt: now - 10 * HOUR,
  ...over,
});

describe('computeStats', () => {
  it('handles an empty board', () => {
    const s = computeStats([], now);
    expect(s.total).toBe(0);
    expect(s.completionRate).toBe(0);
    expect(s.avgLeadTimeHours).toBeNull();
    expect(s.completedPerDay).toHaveLength(7);
  });

  it('counts statuses, open high priority and lead time', () => {
    const s = computeStats(
      [
        task({ status: 'done', createdAt: now - 10 * HOUR, completedAt: now - 2 * HOUR }),
        task({ status: 'done', createdAt: now - 30 * HOUR, completedAt: now - 26 * HOUR }),
        task({ status: 'doing', priority: 'high' }),
        task({ status: 'done', priority: 'high', completedAt: now }),
      ],
      now,
    );
    expect(s.byStatus).toEqual({ todo: 0, doing: 1, done: 3 });
    expect(s.completionRate).toBe(0.75);
    expect(s.highOpen).toBe(1);
    expect(s.avgLeadTimeHours).toBeCloseTo((8 + 4 + 10) / 3);
  });

  it('buckets completions by local day and ignores older ones', () => {
    const s = computeStats(
      [
        task({ status: 'done', completedAt: now }),
        task({ status: 'done', completedAt: now - 24 * HOUR }),
        task({ status: 'done', completedAt: now - 30 * 24 * HOUR }),
      ],
      now,
    );
    const last = s.completedPerDay.at(-1)!;
    expect(last).toEqual({ date: localDate(now), count: 1 });
    expect(s.completedPerDay.reduce((a, d) => a + d.count, 0)).toBe(2);
  });
});
