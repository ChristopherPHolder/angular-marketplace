import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Budget,
  BUDGET_KIND,
  BudgetDraft,
  budgetProblem,
} from '@marketplace/entities/budget/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { BudgetRecord, makeBudgets } from './make-budgets';

/** Budgets that live in memory. What people change stays until the server stops. */
export function createDemoBudgetSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Budget, BudgetDraft> {
  const demo = connection.market(market);

  const settle = (item: BudgetRecord): Budget => ({
    ...item,
    companyName: demo.nameOf('company', item.companyId),
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.tableOf(BUDGET_KIND, makeBudgets, settle);

  return demoSource<Budget, BudgetDraft, BudgetRecord>({
    kind: BUDGET_KIND,
    table,
    begin: (draft, id) => ({
      status: 'planned',
      spent: demo.money(0),
      ...draft,
      id,
    }),
    settle,
    problem: (after) => budgetProblem(after),
  });
}
