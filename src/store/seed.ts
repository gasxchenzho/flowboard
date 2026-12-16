import type { Task } from '../types';

const HOUR = 3_600_000;

export function seedTasks(now = Date.now()): Task[] {
  const t = (
    id: string,
    title: string,
    status: Task['status'],
    priority: Task['priority'],
    tags: string[],
    ageHours: number,
    doneHoursAgo?: number,
  ): Task => ({
    id,
    title,
    description: '',
    status,
    priority,
    tags,
    createdAt: now - ageHours * HOUR,
    completedAt: doneHoursAgo === undefined ? undefined : now - doneHoursAgo * HOUR,
  });

  return [
    t('seed-1', '设计登录页', 'todo', 'high', ['design', 'auth'], 30),
    t('seed-2', '接入错误上报', 'todo', 'medium', ['infra'], 20),
    t('seed-3', '写看板拖拽的 e2e 测试', 'doing', 'high', ['test'], 50),
    t('seed-4', '暗色主题', 'doing', 'low', ['design'], 70),
    t('seed-5', '配置 CI 流水线', 'done', 'high', ['infra'], 120, 26),
    t('seed-6', '初始化项目', 'done', 'medium', ['infra'], 150, 100),
  ];
}
