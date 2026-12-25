import { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Task,
  TASK_KIND,
  TaskDraft,
  taskProblem,
} from '@marketplace/entities/task/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { TaskRecord, makeTasks } from './make-tasks';

/** Tasks that live in memory. What people change stays until the server stops. */
export function createDemoTaskSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Task, TaskDraft> {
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
  const table = demo.tableOf(TASK_KIND, makeTasks, settle);

  return demoSource<Task, TaskDraft, TaskRecord>({
    kind: TASK_KIND,
    table,
    begin: (draft, id) => ({
      status: 'open',
      createdAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    problem: (after) => taskProblem(after),
  });
}
