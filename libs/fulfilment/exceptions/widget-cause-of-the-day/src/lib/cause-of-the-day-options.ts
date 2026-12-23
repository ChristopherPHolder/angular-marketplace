/** What a market can choose about this widget. */
export interface CauseOfTheDayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CAUSE_OF_THE_DAY_DEFAULTS: CauseOfTheDayOptions = {
  title: 'Causes of the day',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCauseOfTheDayOptions(
  options: Partial<CauseOfTheDayOptions> = {},
): CauseOfTheDayOptions {
  const chosen = { ...CAUSE_OF_THE_DAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
