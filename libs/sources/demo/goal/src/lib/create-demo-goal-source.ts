import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Goal,
  GOAL_KIND,
  GoalDraft,
  goalProblem,
} from '@marketplace/entities/goal/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { GoalRecord, makeGoals } from './make-goals';

/** Goals that live in memory. What people change stays until the server stops. */
export function createDemoGoalSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Goal, GoalDraft> {
  const demo = connection.market(market);

  const settle = (item: GoalRecord): Goal => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.tableOf(GOAL_KIND, makeGoals, settle);

  return demoSource<Goal, GoalDraft, GoalRecord>({
    kind: GOAL_KIND,
    table,
    begin: (draft, id) => ({ status: 'on-track', ...draft, id }),
    settle,
    problem: (after) => goalProblem(after),
  });
}
