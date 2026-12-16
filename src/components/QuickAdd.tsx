import { useState, type FormEvent } from 'react';
import { parseQuickAdd } from '../lib/parse';
import { useTasks } from '../store/tasks';

export function QuickAdd() {
  const add = useTasks((s) => s.add);
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  function submit(e: FormEvent) {
    e.preventDefault();
    const parsed = parseQuickAdd(value);
    if (!parsed.title) {
      setError('请输入任务标题');
      return;
    }
    add(parsed);
    setValue('');
    setError(null);
  }

  return (
    <form className="quick-add" onSubmit={submit}>
      <input
        aria-label="新任务"
        placeholder="新任务… 支持 #标签 和 !high / !low"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">添加</button>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
    </form>
  );
}
