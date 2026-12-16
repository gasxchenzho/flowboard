import { useMemo, useState } from 'react';
import { Column } from '../components/Column';
import { FilterBar } from '../components/FilterBar';
import { QuickAdd } from '../components/QuickAdd';
import { TaskDialog } from '../components/TaskDialog';
import { allTags, EMPTY_FILTER, filterTasks } from '../lib/filter';
import { useTasks } from '../store/tasks';
import { STATUSES, type Task } from '../types';

export function BoardPage() {
  const tasks = useTasks((s) => s.tasks);
  const clearDone = useTasks((s) => s.clearDone);
  const [filter, setFilter] = useState(EMPTY_FILTER);
  const [editingId, setEditingId] = useState<string | null>(null);

  const visible = useMemo(() => filterTasks(tasks, filter), [tasks, filter]);
  const tags = useMemo(() => allTags(tasks), [tasks]);
  const editing = tasks.find((t) => t.id === editingId);
  const open = (t: Task) => setEditingId(t.id);

  return (
    <>
      <div className="toolbar">
        <QuickAdd />
        <FilterBar filter={filter} tags={tags} onChange={setFilter} />
        <button type="button" onClick={clearDone}>
          清空已完成
        </button>
      </div>
      <div className="board">
        {STATUSES.map((s) => (
          <Column key={s} status={s} tasks={visible.filter((t) => t.status === s)} onOpen={open} />
        ))}
      </div>
      {editing && <TaskDialog key={editing.id} task={editing} onClose={() => setEditingId(null)} />}
    </>
  );
}
