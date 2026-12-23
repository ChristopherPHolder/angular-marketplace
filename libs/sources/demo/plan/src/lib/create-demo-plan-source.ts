import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { PlanSource } from '@marketplace/entities/plan/contract';
import {
  Plan,
  PlanDraft,
  canPlanBecome,
  planTitle,
  selectPlans,
  planProblem,
} from '@marketplace/entities/plan/model';

import { makePlans } from './make-plans';

/** Plans that live in memory. What people change stays until the server stops. */
export function createDemoPlanSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): PlanSource {
  const demo = connection.market(market);

  const settle = (item: Plan): Plan => item;
  const table = demo.table<Plan>('plan', planTitle, (start, chance) =>
    makePlans(start, chance).map(settle),
  );

  return demoSource<Plan, PlanDraft, Plan>({
    label: 'plan',
    table,
    select: selectPlans,
    begin: (draft, id) => ({ status: 'draft', subscribers: 0, ...draft, id }),
    settle,

    canBecome: canPlanBecome,
    problem: (after) => planProblem(after),
  });
}
