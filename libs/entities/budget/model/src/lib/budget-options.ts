import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const BUDGET_STATUSES = [
  {
    value: 'planned',
    label: 'Planned',
    tone: 'primary',
    next: ['active', 'archived'],
    isOpen: true,
    step: 'Plan it',
  },
  {
    value: 'active',
    label: 'In use',
    tone: 'success',
    next: ['closed'],
    step: 'Make active',
  },
  {
    value: 'closed',
    label: 'Closed',
    tone: 'neutral',
    next: ['archived'],
    step: 'Close',
    isFinal: true,
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: [],
    step: 'Archive',
  },
] as const satisfies readonly KindStatus[];

export type BudgetStatus = ChoiceIn<typeof BUDGET_STATUSES>;

export const BUDGET_PERIOD_OPTIONS = [
  { value: 'month', label: 'Month', tone: 'neutral' },
  { value: 'quarter', label: 'Quarter', tone: 'neutral' },
  { value: 'year', label: 'Year', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type BudgetPeriod = ChoiceIn<typeof BUDGET_PERIOD_OPTIONS>;
