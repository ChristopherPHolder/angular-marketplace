/** One of a few answers. The label is in English, for the `text` pipe. */
export interface SyncRunOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type SyncRunStatus = 'running' | 'succeeded' | 'failed';

/** In the order things usually go. */
export const SYNC_RUN_STATUSES: readonly SyncRunOption<SyncRunStatus>[] = [
  { value: 'running', label: 'Running', tone: 'primary' },
  { value: 'succeeded', label: 'Succeeded', tone: 'success' },
  { value: 'failed', label: 'Failed', tone: 'danger' },
];

export type SyncRunDirection = 'in' | 'out';

export const SYNC_RUN_DIRECTION_OPTIONS: readonly SyncRunOption<SyncRunDirection>[] =
  [
    { value: 'in', label: 'Brought in', tone: 'primary' },
    { value: 'out', label: 'Sent out', tone: 'neutral' },
  ];

/** How to show an answer: `syncRunOption(SYNC_RUN_STATUSES, syncRun.status)`. */
export function syncRunOption<Value extends string>(
  options: readonly SyncRunOption<Value>[],
  value: Value,
): SyncRunOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
