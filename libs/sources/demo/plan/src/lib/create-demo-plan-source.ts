import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Plan,
  PLAN_KIND,
  PlanDraft,
  planProblem,
} from '@marketplace/entities/plan/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makePlans } from './make-plans';

/** Plans that live in memory. What people change stays until the server stops. */
export function createDemoPlanSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Plan, PlanDraft> {
  const demo = connection.market(market);

  const settle = (item: Plan): Plan => item;
  const table = demo.tableOf(PLAN_KIND, makePlans, settle);

  return demoSource<Plan, PlanDraft, Plan>({
    kind: PLAN_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', subscribers: 0, ...draft, id }),
    settle,
    problem: (after) => planProblem(after),
  });
}
