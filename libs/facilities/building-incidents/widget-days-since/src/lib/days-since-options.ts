/** What a market can choose about this widget. */
export interface DaysSinceOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DAYS_SINCE_DEFAULTS: DaysSinceOptions = {
  title: 'Last incident',
  link: 'Open last incident',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDaysSinceOptions(
  options: Partial<DaysSinceOptions> = {},
): DaysSinceOptions {
  return { ...DAYS_SINCE_DEFAULTS, ...options };
}
