import { PRIORITIES, PRIORITY_LABEL, type Priority } from '../types';
import type { TaskFilter } from '../lib/filter';

interface Props {
  filter: TaskFilter;
  tags: string[];
  onChange: (f: TaskFilter) => void;
}

export function FilterBar({ filter, tags, onChange }: Props) {
  return (
    <div className="filter-bar">
      <input
        type="search"
        aria-label="搜索"
        placeholder="搜索标题、描述、标签"
        value={filter.query}
        onChange={(e) => onChange({ ...filter, query: e.target.value })}
      />
      <select
        aria-label="优先级"
        value={filter.priority}
        onChange={(e) => onChange({ ...filter, priority: e.target.value as Priority | 'all' })}
      >
        <option value="all">全部优先级</option>
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {PRIORITY_LABEL[p]}
          </option>
        ))}
      </select>
      <div className="tags" role="group" aria-label="标签">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            className="tag"
            aria-pressed={filter.tag === tag}
            onClick={() => onChange({ ...filter, tag: filter.tag === tag ? null : tag })}
          >
            #{tag}
          </button>
        ))}
      </div>
    </div>
  );
}
