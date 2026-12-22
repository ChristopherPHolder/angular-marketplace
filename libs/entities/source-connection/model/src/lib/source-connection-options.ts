/** One of a few answers. The label is in English, for the `text` pipe. */
export interface SourceConnectionOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type SourceConnectionStatus = 'setup' | 'connected' | 'failing' | 'off';

/** In the order things usually go. */
export const SOURCE_CONNECTION_STATUSES: readonly SourceConnectionOption<SourceConnectionStatus>[] =
  [
    { value: 'setup', label: 'Being set up', tone: 'neutral' },
    { value: 'connected', label: 'Connected', tone: 'success' },
    { value: 'failing', label: 'Has problems', tone: 'danger' },
    { value: 'off', label: 'Switched off', tone: 'neutral' },
  ];

export type SourceConnectionSchedule = 'live' | 'hourly' | 'nightly';

export const SOURCE_CONNECTION_SCHEDULE_OPTIONS: readonly SourceConnectionOption<SourceConnectionSchedule>[] =
  [
    { value: 'live', label: 'Live', tone: 'success' },
    { value: 'hourly', label: 'Every hour', tone: 'neutral' },
    { value: 'nightly', label: 'Every night', tone: 'neutral' },
  ];

/** How to show an answer: `sourceConnectionOption(SOURCE_CONNECTION_STATUSES, sourceConnection.status)`. */
export function sourceConnectionOption<Value extends string>(
  options: readonly SourceConnectionOption<Value>[],
  value: Value,
): SourceConnectionOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
