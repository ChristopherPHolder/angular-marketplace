/** One line in the studio. */
export interface OnCallRecord {
  readonly who: string;
  readonly role: string;
  readonly until: string;
}

/** What a market can choose about this widget. */
export interface OnCallOptions {
  readonly title: string;
  readonly rows: readonly OnCallRecord[];
}

export const ON_CALL_DEFAULTS: OnCallOptions = {
  title: 'On call',
  rows: [
    {
      who: 'Kim Berg',
      role: 'First line',
      until: '18:00',
    },
    {
      who: 'Ari Novak',
      role: 'Second line',
      until: 'Monday',
    },
    {
      who: 'Sam Ortiz',
      role: 'Database',
      until: 'Friday',
    },
  ],
};

/** Fills the gaps. */
export function readOnCallOptions(
  options: Partial<OnCallOptions> = {},
): OnCallOptions {
  return { ...ON_CALL_DEFAULTS, ...options };
}
