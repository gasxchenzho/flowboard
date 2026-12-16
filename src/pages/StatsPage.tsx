import { useMemo } from 'react';
import { BarChart } from '../components/BarChart';
import { computeStats } from '../lib/stats';
import { useTasks } from '../store/tasks';
import { STATUSES, STATUS_LABEL } from '../types';

export function StatsPage() {
  const tasks = useTasks((s) => s.tasks);
  const stats = useMemo(() => computeStats(tasks), [tasks]);

  return (
    <div className="stats">
      <div className="tiles">
        <div className="tile">
          <span>总任务</span>
          <strong data-testid="stat-total">{stats.total}</strong>
        </div>
        {STATUSES.map((s) => (
          <div className="tile" key={s}>
            <span>{STATUS_LABEL[s]}</span>
            <strong>{stats.byStatus[s]}</strong>
          </div>
        ))}
        <div className="tile">
          <span>完成率</span>
          <strong data-testid="stat-rate">{Math.round(stats.completionRate * 100)}%</strong>
        </div>
        <div className="tile">
          <span>未完成高优先级</span>
          <strong>{stats.highOpen}</strong>
        </div>
        <div className="tile">
          <span>平均交付时长</span>
          <strong>
            {stats.avgLeadTimeHours === null ? '—' : `${stats.avgLeadTimeHours.toFixed(1)} h`}
          </strong>
        </div>
      </div>
      <h2>近 7 天完成</h2>
      <BarChart data={stats.completedPerDay} />
    </div>
  );
}
