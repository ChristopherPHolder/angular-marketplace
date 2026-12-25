import { KindViews } from '@marketplace/core/kinds/util';
import { Budget, BUDGET_KIND } from '@marketplace/entities/budget/model';
import { BudgetHighlight } from './budget-highlight/budget-highlight';

/** What only budgets have, for the views and pages that all kinds share. */
export const BUDGET_VIEWS: KindViews<Budget> = {
  kind: BUDGET_KIND,
  highlight: BudgetHighlight,
};
