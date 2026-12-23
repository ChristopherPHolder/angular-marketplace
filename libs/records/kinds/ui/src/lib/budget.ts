import {
  BudgetCard,
  BudgetHighlight,
  BudgetInspector,
  BudgetLabel,
  BudgetRow,
  BudgetTile,
  BudgetWays,
} from '@marketplace/entities/budget/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws budgets. */
export const budgetViews: RecordViews = {
  input: 'budget',
  inputs: 'budgets',
  ways: BudgetWays,
  row: BudgetRow,
  card: BudgetCard,
  label: BudgetLabel,
  inspector: BudgetInspector,
  looks: [BudgetLabel, BudgetHighlight, BudgetCard, BudgetTile],
};
