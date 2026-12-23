import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { BudgetSource } from '@marketplace/entities/budget/contract';
import {
  Budget,
  BudgetDraft,
  canBudgetBecome,
  budgetTitle,
  selectBudgets,
  budgetProblem,
} from '@marketplace/entities/budget/model';

import { BudgetRecord, makeBudgets } from './make-budgets';

/** Budgets that live in memory. What people change stays until the server stops. */
export function createDemoBudgetSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): BudgetSource {
  const demo = connection.market(market);

  const settle = (item: BudgetRecord): Budget => ({
    ...item,
    companyName: demo.nameOf('company', item.companyId),
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.table<Budget>('budget', budgetTitle, (start, chance) =>
    makeBudgets(start, chance).map(settle),
  );

  return demoSource<Budget, BudgetDraft, BudgetRecord>({
    label: 'budget',
    table,
    select: selectBudgets,
    begin: (draft, id) => ({
      status: 'planned',
      spent: demo.money(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canBudgetBecome,
    problem: (after) => budgetProblem(after),
  });
}
