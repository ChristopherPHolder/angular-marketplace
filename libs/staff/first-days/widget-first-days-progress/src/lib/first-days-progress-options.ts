/** What a market can choose about this widget. */
export interface FirstDaysProgressOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const FIRST_DAYS_PROGRESS_DEFAULTS: FirstDaysProgressOptions = {
  title: 'Your first days',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readFirstDaysProgressOptions(
  options: Partial<FirstDaysProgressOptions> = {},
): FirstDaysProgressOptions {
  return { ...FIRST_DAYS_PROGRESS_DEFAULTS, ...options };
}
