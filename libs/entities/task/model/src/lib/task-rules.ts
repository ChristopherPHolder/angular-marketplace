import type { Task } from './task';
import type { TaskStatus } from './task-options';

/** What to call one, in a list or a page title. */
export function taskTitle(task: Task): string {
  return task.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<TaskStatus, readonly TaskStatus[]>> = {
  open: ['doing', 'done', 'cancelled'],
  doing: ['waiting', 'done', 'open'],
  waiting: ['doing', 'cancelled'],
  done: ['open'],
  cancelled: [],
};

const OPEN: readonly TaskStatus[] = ['open', 'doing', 'waiting'];

export function nextTaskStatuses({
  status,
}: Pick<Task, 'status'>): readonly TaskStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canTaskBecome(
  { status }: Pick<Task, 'status'>,
  next: TaskStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isTaskOpen({ status }: Pick<Task, 'status'>): boolean {
  return OPEN.includes(status);
}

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
  return isTaskOpen(task) && Date.parse(task.dueAt) < now.getTime();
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
