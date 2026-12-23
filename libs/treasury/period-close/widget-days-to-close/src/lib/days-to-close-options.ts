/** What a market can choose about this widget. */
export interface DaysToCloseOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DAYS_TO_CLOSE_DEFAULTS: DaysToCloseOptions = {
  title: 'Days to close',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDaysToCloseOptions(
  options: Partial<DaysToCloseOptions> = {},
): DaysToCloseOptions {
  return { ...DAYS_TO_CLOSE_DEFAULTS, ...options };
}
