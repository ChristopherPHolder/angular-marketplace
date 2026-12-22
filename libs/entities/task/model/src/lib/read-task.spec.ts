import { readTask } from './read-task';
import { taskWords, selectTasks } from './select-tasks';
import type { Task } from './task';

const task: Task = {
  id: 'demo:1',
  status: 'open',
  title: 'Read the summer page',
  kind: 'approve',
  priority: 'low',
  createdById: 'demo:1',
  createdByName: 'Somebody',
  steps: [{ text: 'Read it once', done: false }],
  dueAt: '2026-03-09T12:00:00Z',
  createdAt: '2026-03-09T12:00:00Z',
};

describe(readTask, () => {
  it('reads what we send, and nothing else', () => {
    expect(readTask({ ...task, surprise: true })).toEqual(task);
  });

  it('refuses it without title', () => {
    expect(readTask({ ...task, title: undefined })).toBeUndefined();
    expect(readTask({ ...task, status: 'made-up' })).toBeUndefined();
    expect(readTask('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readTask({ ...task, note: Symbol() })).toEqual(task);
  });
});

describe(selectTasks, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...task, id: `demo:${id}` }));
    const all = [task, ...others];

    expect(taskWords(task)).toContain('Read the summer page');
    expect(
      selectTasks(all, { text: 'read', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectTasks(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectTasks(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
