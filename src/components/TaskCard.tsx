import { STATUSES, STATUS_LABEL, PRIORITY_LABEL, type Task } from '../types';
import { useTasks } from '../store/tasks';

interface Props {
  task: Task;
  onOpen: (task: Task) => void;
  onDropBefore: (draggedId: string, beforeId: string) => void;
}

export const DRAG_TYPE = 'text/x-flowboard-task';

export function TaskCard({ task, onOpen, onDropBefore }: Props) {
  const move = useTasks((s) => s.move);
  const idx = STATUSES.indexOf(task.status);
  const prev = STATUSES[idx - 1];
  const next = STATUSES[idx + 1];

  return (
    <article
      className={`card prio-${task.priority}`}
      data-testid="task-card"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData(DRAG_TYPE, task.id);
        e.dataTransfer.effectAllowed = 'move';
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        const id = e.dataTransfer.getData(DRAG_TYPE);
        if (!id) return;
        e.preventDefault();
        e.stopPropagation();
        onDropBefore(id, task.id);
      }}
    >
      <button type="button" className="card-title" onClick={() => onOpen(task)}>
        {task.title}
      </button>
      <div className="card-meta">
        <span className={`badge prio-${task.priority}`}>{PRIORITY_LABEL[task.priority]}</span>
        {task.tags.map((t) => (
          <span key={t} className="badge">
            #{t}
          </span>
        ))}
      </div>
      <div className="card-actions">
        {prev && (
          <button
            type="button"
            aria-label={`移到「${STATUS_LABEL[prev]}」`}
            onClick={() => move(task.id, prev)}
          >
            ←
          </button>
        )}
        {next && (
          <button
            type="button"
            aria-label={`移到「${STATUS_LABEL[next]}」`}
            onClick={() => move(task.id, next)}
          >
            →
          </button>
        )}
      </div>
    </article>
  );
}
