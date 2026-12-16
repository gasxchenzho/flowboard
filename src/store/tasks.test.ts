import { useTasks } from './tasks';

const api = () => useTasks.getState();
const ids = () => api().tasks.map((t) => t.title);

describe('task store', () => {
  it('adds a task with defaults', () => {
    const t = api().add({ title: '  hello ' });
    expect(t).toMatchObject({ title: 'hello', status: 'todo', priority: 'medium', tags: [] });
    expect(api().tasks).toHaveLength(1);
  });

  it('sets and clears completedAt when moving in and out of done', () => {
    const t = api().add({ title: 'a' });
    api().move(t.id, 'done');
    expect(api().tasks[0]?.completedAt).toBeTypeOf('number');
    api().move(t.id, 'doing');
    expect(api().tasks[0]?.completedAt).toBeUndefined();
  });

  it('reorders before another task', () => {
    const a = api().add({ title: 'a' });
    api().add({ title: 'b' });
    const c = api().add({ title: 'c' });
    api().move(c.id, 'todo', a.id);
    expect(ids()).toEqual(['c', 'a', 'b']);
    api().move(c.id, 'todo');
    expect(ids()).toEqual(['a', 'b', 'c']);
  });

  it('ignores moves of unknown ids or onto itself', () => {
    const a = api().add({ title: 'a' });
    const before = api().tasks;
    api().move('nope', 'done');
    api().move(a.id, 'done', a.id);
    expect(api().tasks).toBe(before);
  });

  it('updates, removes and clears done', () => {
    const a = api().add({ title: 'a' });
    const b = api().add({ title: 'b' });
    api().update(a.id, { title: 'A', status: 'done' });
    expect(api().tasks[0]).toMatchObject({ title: 'A', status: 'done' });
    api().clearDone();
    expect(ids()).toEqual(['b']);
    api().remove(b.id);
    expect(api().tasks).toEqual([]);
  });

  it('reset restores the seed data', () => {
    api().reset();
    expect(api().tasks.length).toBeGreaterThan(0);
  });
});
