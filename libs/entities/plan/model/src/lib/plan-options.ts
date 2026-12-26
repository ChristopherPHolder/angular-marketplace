import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const PLAN_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['offered', 'retired'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'offered',
    label: 'On offer',
    tone: 'success',
    next: ['retired'],
    step: 'Offer it',
  },
  {
    value: 'retired',
    label: 'No longer offered',
    tone: 'neutral',
    next: [],
    step: 'Retire',
  },
] as const satisfies readonly KindStatus[];

export type PlanStatus = ChoiceIn<typeof PLAN_STATUSES>;

export const PLAN_PERIOD_OPTIONS = [
  { value: 'month', label: 'Monthly', tone: 'neutral' },
  { value: 'quarter', label: 'Every three months', tone: 'neutral' },
  { value: 'year', label: 'Yearly', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type PlanPeriod = ChoiceIn<typeof PLAN_PERIOD_OPTIONS>;
