/** What a market can choose about this widget. */
export interface DaysRemainingOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DAYS_REMAINING_DEFAULTS: DaysRemainingOptions = {
  title: 'Days left in the period',
  link: 'Open the target',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDaysRemainingOptions(
  options: Partial<DaysRemainingOptions> = {},
): DaysRemainingOptions {
  return { ...DAYS_REMAINING_DEFAULTS, ...options };
}
