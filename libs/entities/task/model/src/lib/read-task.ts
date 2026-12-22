import type { Task, TaskStep } from './task';
import {
  TASK_ABOUT_KIND_OPTIONS,
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  TASK_STATUSES,
} from './task-options';
import { flag, listOf, moment, object, oneOf, text } from './readers';

const readTaskStep = object<TaskStep>(
  {
    text: text,
    done: flag,
  },
  {},
);

const read = object<Task>(
  {
    id: text,
    status: oneOf(TASK_STATUSES),
    title: text,
    kind: oneOf(TASK_KIND_OPTIONS),
    priority: oneOf(TASK_PRIORITY_OPTIONS),
    createdById: text,
    createdByName: text,
    steps: listOf(readTaskStep),
    dueAt: moment,
    createdAt: moment,
  },
  {
    note: text,
    assigneeId: text,
    assigneeName: text,
    aboutKind: oneOf(TASK_ABOUT_KIND_OPTIONS),
    aboutId: text,
    aboutName: text,
    finishedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readTask(value: unknown): Task | undefined {
  return read(value);
}
