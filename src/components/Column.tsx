import { useState } from 'react';
import { STATUS_LABEL, type Status, type Task } from '../types';
import { useTasks } from '../store/tasks';
import { DRAG_TYPE, TaskCard } from './TaskCard';

interface Props {
  status: Status;
  tasks: Task[];
  onOpen: (task: Task) => void;
}

export function Column({ status, tasks, onOpen }: Props) {
  const move = useTasks((s) => s.move);
  const [over, setOver] = useState(false);

  return (
    <section
      className={`column${over ? ' over' : ''}`}
      aria-label={STATUS_LABEL[status]}
      data-status={status}
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes(DRAG_TYPE)) return;
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        setOver(false);
        const id = e.dataTransfer.getData(DRAG_TYPE);
        if (!id) return;
        e.preventDefault();
        move(id, status);
      }}
    >
      <header>
        <h2>{STATUS_LABEL[status]}</h2>
        <span className="count" aria-label="数量">
          {tasks.length}
        </span>
      </header>
      <div className="cards">
        {tasks.map((t) => (
          <TaskCard
            key={t.id}
            task={t}
            onOpen={onOpen}
            onDropBefore={(id, beforeId) => {
              setOver(false);
              move(id, status, beforeId);
            }}
          />
        ))}
        {tasks.length === 0 && <p className="empty">拖到这里</p>}
      </div>
    </section>
  );
}
