/** What a market can choose about this widget. */
export interface DowntimeOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DOWNTIME_DEFAULTS: DowntimeOptions = {
  title: 'Equipment out of use',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDowntimeOptions(
  options: Partial<DowntimeOptions> = {},
): DowntimeOptions {
  return { ...DOWNTIME_DEFAULTS, ...options };
}
