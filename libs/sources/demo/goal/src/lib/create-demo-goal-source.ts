import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { GoalSource } from '@marketplace/entities/goal/contract';
import {
  Goal,
  GoalDraft,
  canGoalBecome,
  goalTitle,
  selectGoals,
  goalProblem,
} from '@marketplace/entities/goal/model';

import { GoalRecord, makeGoals } from './make-goals';

/** Goals that live in memory. What people change stays until the server stops. */
export function createDemoGoalSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): GoalSource {
  const demo = connection.market(market);

  const settle = (item: GoalRecord): Goal => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.table<Goal>('goal', goalTitle, (start, chance) =>
    makeGoals(start, chance).map(settle),
  );

  return demoSource<Goal, GoalDraft, GoalRecord>({
    label: 'goal',
    table,
    select: selectGoals,
    begin: (draft, id) => ({ status: 'on-track', ...draft, id }),
    settle,

    canBecome: canGoalBecome,
    problem: (after) => goalProblem(after),
  });
}
