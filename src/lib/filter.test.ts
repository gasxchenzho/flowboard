import { allTags, EMPTY_FILTER, filterTasks } from './filter';
import type { Task } from '../types';

const task = (over: Partial<Task>): Task => ({
  id: Math.random().toString(),
  title: 't',
  description: '',
  status: 'todo',
  priority: 'medium',
  tags: [],
  createdAt: 0,
  ...over,
});

const tasks = [
  task({ title: 'Login page', tags: ['auth'], priority: 'high' }),
  task({ title: 'Docs', description: 'write the login guide', tags: ['docs'] }),
  task({ title: 'CI', tags: ['infra', 'auth'], priority: 'low' }),
];

describe('filterTasks', () => {
  it('returns everything for the empty filter', () => {
    expect(filterTasks(tasks, EMPTY_FILTER)).toHaveLength(3);
  });
  it('searches title and description case-insensitively', () => {
    expect(filterTasks(tasks, { ...EMPTY_FILTER, query: 'LOGIN' }).map((t) => t.title)).toEqual([
      'Login page',
      'Docs',
    ]);
  });
  it('combines priority and tag', () => {
    expect(filterTasks(tasks, { query: '', priority: 'low', tag: 'auth' })).toHaveLength(1);
    expect(filterTasks(tasks, { query: '', priority: 'high', tag: 'infra' })).toHaveLength(0);
  });
  it('lists unique sorted tags', () => {
    expect(allTags(tasks)).toEqual(['auth', 'docs', 'infra']);
  });
});
