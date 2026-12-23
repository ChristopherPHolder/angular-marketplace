/** What a market can choose about this widget. */
export interface BookableTimesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BOOKABLE_TIMES_DEFAULTS: BookableTimesOptions = {
  title: 'Where times can be booked',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBookableTimesOptions(
  options: Partial<BookableTimesOptions> = {},
): BookableTimesOptions {
  const chosen = { ...BOOKABLE_TIMES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
