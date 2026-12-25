import type { Task } from './task';
import { TASK_KIND } from './task-kind';

/** From 0 to 100. A task without steps is done or it isn't. */
export function taskProgress({
  steps,
  status,
}: Pick<Task, 'steps' | 'status'>): number {
  if (status === 'done') return 100;
  if (!steps.length) return 0;
  return Math.round(
    (steps.filter(({ done }) => done).length / steps.length) * 100,
  );
}

export function isTaskOverdue(
  task: Pick<Task, 'dueAt' | 'status'>,
  now = new Date(),
): boolean {
  return TASK_KIND.isOpen(task) && Date.parse(task.dueAt) < now.getTime();
}

/** Why it can't be like this. */
export function taskProblem({
  status,
  assigneeId,
  steps,
}: Task): string | undefined {
  if (status === 'doing' && !assigneeId) return 'Say who does it first';
  if (status === 'done' && steps.some(({ done }) => !done))
    return 'There are steps left to do';
  return undefined;
}
