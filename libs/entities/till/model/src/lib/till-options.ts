/** One of a few answers. The label is in English, for the `text` pipe. */
export interface TillOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type TillStatus = 'closed' | 'open';

/** In the order things usually go. */
export const TILL_STATUSES: readonly TillOption<TillStatus>[] = [
  { value: 'closed', label: 'Closed', tone: 'neutral' },
  { value: 'open', label: 'Open', tone: 'success' },
];

/** How to show an answer: `tillOption(TILL_STATUSES, till.status)`. */
export function tillOption<Value extends string>(
  options: readonly TillOption<Value>[],
  value: Value,
): TillOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
