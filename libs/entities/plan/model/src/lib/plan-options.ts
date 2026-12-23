/** One of a few answers. The label is in English, for the `text` pipe. */
export interface PlanOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type PlanStatus = 'draft' | 'offered' | 'retired';

/** In the order things usually go. */
export const PLAN_STATUSES: readonly PlanOption<PlanStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'offered', label: 'On offer', tone: 'success' },
  { value: 'retired', label: 'No longer offered', tone: 'neutral' },
];

export type PlanPeriod = 'month' | 'quarter' | 'year';

export const PLAN_PERIOD_OPTIONS: readonly PlanOption<PlanPeriod>[] = [
  { value: 'month', label: 'Monthly', tone: 'neutral' },
  { value: 'quarter', label: 'Every three months', tone: 'neutral' },
  { value: 'year', label: 'Yearly', tone: 'neutral' },
];

/** How to show an answer: `planOption(PLAN_STATUSES, plan.status)`. */
export function planOption<Value extends string>(
  options: readonly PlanOption<Value>[],
  value: Value,
): PlanOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
