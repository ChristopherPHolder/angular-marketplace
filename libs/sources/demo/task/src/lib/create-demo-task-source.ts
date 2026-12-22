import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { TaskSource } from '@marketplace/entities/task/contract';
import {
  Task,
  TaskDraft,
  canTaskBecome,
  taskTitle,
  selectTasks,
  taskProblem,
} from '@marketplace/entities/task/model';

import { TaskRecord, makeTasks } from './make-tasks';

/** Tasks that live in memory. What people change stays until the server stops. */
export function createDemoTaskSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): TaskSource {
  const demo = connection.market(market);

  const settle = (item: TaskRecord): Task => ({
    ...item,
    assigneeName: item.assigneeId
      ? demo.nameOf('user', item.assigneeId)
      : undefined,
    createdByName: demo.nameOf('user', item.createdById),
    aboutName:
      item.aboutKind && item.aboutId
        ? demo.nameOf(item.aboutKind, item.aboutId)
        : undefined,
    finishedAt:
      item.status === 'done' ? (item.finishedAt ?? demo.at(0)) : undefined,
  });
  const table = demo.table<Task>('task', taskTitle, (start, chance) =>
    makeTasks(start, chance).map(settle),
  );

  return demoSource<Task, TaskDraft, TaskRecord>({
    label: 'task',
    table,
    select: selectTasks,
    begin: (draft, id) => ({
      status: 'open',
      createdAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canTaskBecome,
    problem: (after) => taskProblem(after),
  });
}
