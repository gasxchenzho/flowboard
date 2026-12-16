import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { useTasks } from './store/tasks';

function setup() {
  window.location.hash = '#/';
  const user = userEvent.setup();
  render(<App />);
  return user;
}

describe('App', () => {
  it('adds a task through quick add', async () => {
    const user = setup();
    await user.type(screen.getByLabelText('新任务'), '修复 bug #urgent !high{Enter}');
    const todo = screen.getByRole('region', { name: '待办' });
    expect(within(todo).getByText('修复 bug')).toBeInTheDocument();
    expect(within(todo).getByText('#urgent')).toBeInTheDocument();
    expect(useTasks.getState().tasks[0]?.priority).toBe('high');
  });

  it('shows an error for an empty title', async () => {
    const user = setup();
    await user.type(screen.getByLabelText('新任务'), '#only-tag{Enter}');
    expect(screen.getByRole('alert')).toHaveTextContent('请输入任务标题');
  });

  it('moves a card with the arrow buttons', async () => {
    useTasks.getState().add({ title: '移动我' });
    const user = setup();
    await user.click(screen.getByRole('button', { name: '移到「进行中」' }));
    const doing = screen.getByRole('region', { name: '进行中' });
    expect(within(doing).getByText('移动我')).toBeInTheDocument();
  });

  it('filters by search and tag', async () => {
    useTasks.getState().add({ title: 'alpha', tags: ['x'] });
    useTasks.getState().add({ title: 'beta', tags: ['y'] });
    const user = setup();
    await user.type(screen.getByLabelText('搜索'), 'alp');
    expect(screen.queryByText('beta')).not.toBeInTheDocument();
    await user.clear(screen.getByLabelText('搜索'));
    await user.click(screen.getByRole('button', { name: '#y' }));
    expect(screen.queryByText('alpha')).not.toBeInTheDocument();
    expect(screen.getByText('beta')).toBeInTheDocument();
  });

  it('edits and deletes a task in the dialog', async () => {
    useTasks.getState().add({ title: 'old' });
    const user = setup();
    await user.click(screen.getByRole('button', { name: 'old' }));
    const dialog = screen.getByRole('dialog', { name: '编辑任务' });
    const title = within(dialog).getByLabelText('标题');
    await user.clear(title);
    await user.type(title, 'new');
    await user.type(within(dialog).getByLabelText('标签（逗号分隔）'), '#A, b, a');
    await user.click(within(dialog).getByRole('button', { name: '保存' }));
    expect(useTasks.getState().tasks[0]).toMatchObject({ title: 'new', tags: ['a', 'b'] });

    await user.click(screen.getByRole('button', { name: 'new' }));
    await user.click(screen.getByRole('button', { name: '删除' }));
    expect(useTasks.getState().tasks).toEqual([]);
  });

  it('closes the dialog with Escape', async () => {
    useTasks.getState().add({ title: 'esc' });
    const user = setup();
    await user.click(screen.getByRole('button', { name: 'esc' }));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows statistics', async () => {
    const { add, move } = useTasks.getState();
    move(add({ title: 'a' }).id, 'done');
    add({ title: 'b' });
    const user = setup();
    await user.click(screen.getByRole('link', { name: '统计' }));
    expect(screen.getByTestId('stat-total')).toHaveTextContent('2');
    expect(screen.getByTestId('stat-rate')).toHaveTextContent('50%');
    expect(screen.getByRole('img', { name: '近 7 天每日完成数' })).toBeInTheDocument();
  });

  it('toggles the theme', async () => {
    const user = setup();
    const before = document.documentElement.dataset.theme;
    await user.click(screen.getByRole('button', { name: '切换主题' }));
    expect(document.documentElement.dataset.theme).not.toBe(before);
  });
});
