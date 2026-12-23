/** One of a few answers. The label is in English, for the `text` pipe. */
export interface RecallOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type RecallStatus = 'draft' | 'open' | 'done' | 'cancelled';

/** In the order things usually go. */
export const RECALL_STATUSES: readonly RecallOption<RecallStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'open', label: 'Running', tone: 'danger' },
  { value: 'done', label: 'Done', tone: 'success' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

export type RecallRisk = 'low' | 'serious' | 'dangerous';

export const RECALL_RISK_OPTIONS: readonly RecallOption<RecallRisk>[] = [
  { value: 'low', label: 'Low', tone: 'neutral' },
  { value: 'serious', label: 'Serious', tone: 'warning' },
  { value: 'dangerous', label: 'Dangerous', tone: 'danger' },
];

export type RecallRemedy = 'refund' | 'replace' | 'repair';

export const RECALL_REMEDY_OPTIONS: readonly RecallOption<RecallRemedy>[] = [
  { value: 'refund', label: 'Money back', tone: 'neutral' },
  { value: 'replace', label: 'A new one', tone: 'neutral' },
  { value: 'repair', label: 'Repair', tone: 'neutral' },
];

/** How to show an answer: `recallOption(RECALL_STATUSES, recall.status)`. */
export function recallOption<Value extends string>(
  options: readonly RecallOption<Value>[],
  value: Value,
): RecallOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
