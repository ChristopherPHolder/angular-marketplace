/** One of a few answers. The label is in English, for the `text` pipe. */
export interface InstalledAppOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type InstalledAppStatus = 'active' | 'asks' | 'paused' | 'removed';

/** In the order things usually go. */
export const INSTALLED_APP_STATUSES: readonly InstalledAppOption<InstalledAppStatus>[] =
  [
    { value: 'active', label: 'Active', tone: 'success' },
    { value: 'asks', label: 'Asks for more', tone: 'warning' },
    { value: 'paused', label: 'Paused', tone: 'neutral' },
    { value: 'removed', label: 'Removed', tone: 'neutral' },
  ];

/** How to show an answer: `installedAppOption(INSTALLED_APP_STATUSES, installedApp.status)`. */
export function installedAppOption<Value extends string>(
  options: readonly InstalledAppOption<Value>[],
  value: Value,
): InstalledAppOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
