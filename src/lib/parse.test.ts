import { parseQuickAdd } from './parse';

describe('parseQuickAdd', () => {
  it('extracts tags and priority', () => {
    expect(parseQuickAdd('Fix login #Bug #auth !high')).toEqual({
      title: 'Fix login',
      tags: ['bug', 'auth'],
      priority: 'high',
    });
  });

  it('defaults to medium priority with no tags', () => {
    expect(parseQuickAdd('  写周报  ')).toEqual({ title: '写周报', tags: [], priority: 'medium' });
  });

  it('accepts numeric priorities and de-duplicates tags', () => {
    expect(parseQuickAdd('a #x #X !1')).toEqual({ title: 'a', tags: ['x'], priority: 'low' });
  });

  it('keeps unknown !words in the title', () => {
    expect(parseQuickAdd('ship it !now').title).toBe('ship it !now');
  });

  it('supports unicode tags', () => {
    expect(parseQuickAdd('任务 #前端').tags).toEqual(['前端']);
  });
});
