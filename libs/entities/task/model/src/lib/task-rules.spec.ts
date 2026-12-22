import type { Task } from './task';
import {
  canTaskBecome,
  isTaskOpen,
  isTaskOverdue,
  nextTaskStatuses,
  taskProblem,
  taskProgress,
} from './task-rules';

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
const create = (changes: Partial<Task> = {}): Task => ({ ...task, ...changes });

describe('the rules of a task', () => {
  it('goes from open only where it may', () => {
    const one = create({ status: 'open' });

    expect(nextTaskStatuses(one)).toEqual(['doing', 'done', 'cancelled']);
    expect(canTaskBecome(one, 'doing')).toBe(true);
    expect(canTaskBecome(one, 'waiting')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isTaskOpen(create({ status: 'open' }))).toBe(true);
    expect(isTaskOpen(create({ status: 'cancelled' }))).toBe(false);
  });

  it('is only done once every step is', () => {
    const steps = [
      { text: 'Fetch it', done: true },
      { text: 'Pack it', done: false },
    ];

    expect(taskProgress(create({ steps }))).toBe(50);
    expect(taskProblem(create({ steps, status: 'done' }))).toBe(
      'There are steps left to do',
    );
    expect(
      taskProblem(create({ steps: steps.slice(0, 1), status: 'done' })),
    ).toBeUndefined();
  });

  it('needs somebody before it starts', () => {
    expect(taskProblem(create({ status: 'doing' }))).toBe(
      'Say who does it first',
    );
    expect(
      taskProblem(create({ status: 'doing', assigneeId: 'demo:3' })),
    ).toBeUndefined();
  });

  it('is late only while there is something to do', () => {
    const later = new Date('2026-03-10T12:00:00Z');

    expect(isTaskOverdue(create(), later)).toBe(true);
    expect(isTaskOverdue(create({ status: 'done' }), later)).toBe(false);
  });
});
