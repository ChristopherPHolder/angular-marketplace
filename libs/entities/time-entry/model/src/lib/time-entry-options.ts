/** One of a few answers. The label is in English, for the `text` pipe. */
export interface TimeEntryOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type TimeEntryStatus = 'running' | 'recorded' | 'approved' | 'rejected';

/** In the order things usually go. */
export const TIME_ENTRY_STATUSES: readonly TimeEntryOption<TimeEntryStatus>[] =
  [
    { value: 'running', label: 'Running', tone: 'primary' },
    { value: 'recorded', label: 'To approve', tone: 'warning' },
    { value: 'approved', label: 'Approved', tone: 'success' },
    { value: 'rejected', label: 'Sent back', tone: 'danger' },
  ];

export type TimeEntrySource = 'clock' | 'phone' | 'hand';

export const TIME_ENTRY_SOURCE_OPTIONS: readonly TimeEntryOption<TimeEntrySource>[] =
  [
    { value: 'clock', label: 'Time clock', tone: 'neutral' },
    { value: 'phone', label: 'Phone', tone: 'primary' },
    { value: 'hand', label: 'By hand', tone: 'warning' },
  ];

/** How to show an answer: `timeEntryOption(TIME_ENTRY_STATUSES, timeEntry.status)`. */
export function timeEntryOption<Value extends string>(
  options: readonly TimeEntryOption<Value>[],
  value: Value,
): TimeEntryOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
