/** One of a few answers. The label is in English, for the `text` pipe. */
export interface CaseOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type CaseStatus = 'new' | 'open' | 'waiting' | 'solved' | 'closed';

/** In the order things usually go. */
export const CASE_STATUSES: readonly CaseOption<CaseStatus>[] = [
  { value: 'new', label: 'New', tone: 'primary' },
  { value: 'open', label: 'In progress', tone: 'warning' },
  { value: 'waiting', label: 'Waiting for an answer', tone: 'neutral' },
  { value: 'solved', label: 'Solved', tone: 'success' },
  { value: 'closed', label: 'Closed', tone: 'neutral' },
];

export type CaseTopic = 'account' | 'order' | 'payment' | 'listing' | 'other';

export const CASE_TOPIC_OPTIONS: readonly CaseOption<CaseTopic>[] = [
  { value: 'account', label: 'Account', tone: 'neutral' },
  { value: 'order', label: 'Order', tone: 'neutral' },
  { value: 'payment', label: 'Payment', tone: 'neutral' },
  { value: 'listing', label: 'Listing', tone: 'neutral' },
  { value: 'other', label: 'Something else', tone: 'neutral' },
];

export type CasePriority = 'low' | 'normal' | 'urgent';

export const CASE_PRIORITY_OPTIONS: readonly CaseOption<CasePriority>[] = [
  { value: 'low', label: 'Low', tone: 'neutral' },
  { value: 'normal', label: 'Normal', tone: 'primary' },
  { value: 'urgent', label: 'Urgent', tone: 'danger' },
];

/** How to show an answer: `caseOption(CASE_STATUSES, case.status)`. */
export function caseOption<Value extends string>(
  options: readonly CaseOption<Value>[],
  value: Value,
): CaseOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
