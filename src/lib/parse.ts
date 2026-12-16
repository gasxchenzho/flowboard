import { PRIORITIES, type Priority } from '../types';

export interface ParsedInput {
  title: string;
  tags: string[];
  priority: Priority;
}

/**
 * Quick-add syntax: "Fix login page #bug #auth !high"
 *  - `#tag` adds a tag (lower-cased, de-duplicated)
 *  - `!low` / `!medium` / `!high` (or !1 / !2 / !3) sets the priority
 * Everything else becomes the title.
 */
export function parseQuickAdd(input: string): ParsedInput {
  const tags: string[] = [];
  let priority: Priority = 'medium';
  const words: string[] = [];

  for (const token of input.trim().split(/\s+/)) {
    if (!token) continue;
    if (/^#[\p{L}\p{N}_-]+$/u.test(token)) {
      const tag = token.slice(1).toLowerCase();
      if (!tags.includes(tag)) tags.push(tag);
      continue;
    }
    const p = /^!(\w+)$/.exec(token)?.[1]?.toLowerCase();
    if (p) {
      const byNumber = ({ '1': 'low', '2': 'medium', '3': 'high' } as const)[p as '1' | '2' | '3'];
      const value = byNumber ?? (PRIORITIES as readonly string[]).find((x) => x === p);
      if (value) {
        priority = value as Priority;
        continue;
      }
    }
    words.push(token);
  }

  return { title: words.join(' '), tags, priority };
}
