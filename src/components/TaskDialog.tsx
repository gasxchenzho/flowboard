import { useEffect, useRef, useState, type FormEvent } from 'react';
import { PRIORITIES, PRIORITY_LABEL, STATUSES, STATUS_LABEL, type Task } from '../types';
import { useTasks } from '../store/tasks';

interface Props {
  task: Task;
  onClose: () => void;
}

export function TaskDialog({ task, onClose }: Props) {
  const update = useTasks((s) => s.update);
  const remove = useTasks((s) => s.remove);
  const [draft, setDraft] = useState({
    title: task.title,
    description: task.description,
    priority: task.priority,
    status: task.status,
    tags: task.tags.join(', '),
  });
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  function save(e: FormEvent) {
    e.preventDefault();
    if (!draft.title.trim()) return;
    update(task.id, {
      title: draft.title.trim(),
      description: draft.description.trim(),
      priority: draft.priority,
      status: draft.status,
      tags: [
        ...new Set(
          draft.tags
            .split(',')
            .map((t) => t.trim().replace(/^#/, '').toLowerCase())
            .filter(Boolean),
        ),
      ],
    });
    onClose();
  }

  return (
    <div className="backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form
        role="dialog"
        aria-modal="true"
        aria-label="编辑任务"
        className="dialog"
        onSubmit={save}
      >
        <label>
          标题
          <input
            ref={titleRef}
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            required
          />
        </label>
        <label>
          描述
          <textarea
            rows={4}
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
          />
        </label>
        <div className="row">
          <label>
            状态
            <select
              value={draft.status}
              onChange={(e) => setDraft({ ...draft, status: e.target.value as Task['status'] })}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABEL[s]}
                </option>
              ))}
            </select>
          </label>
          <label>
            优先级
            <select
              value={draft.priority}
              onChange={(e) => setDraft({ ...draft, priority: e.target.value as Task['priority'] })}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {PRIORITY_LABEL[p]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          标签（逗号分隔）
          <input
            value={draft.tags}
            onChange={(e) => setDraft({ ...draft, tags: e.target.value })}
          />
        </label>
        <div className="dialog-actions">
          <button
            type="button"
            className="danger"
            onClick={() => {
              remove(task.id);
              onClose();
            }}
          >
            删除
          </button>
          <span className="spacer" />
          <button type="button" onClick={onClose}>
            取消
          </button>
          <button type="submit" className="primary">
            保存
          </button>
        </div>
      </form>
    </div>
  );
}
