/** What a market can choose about this widget. */
export interface FeesEarnedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FEES_EARNED_DEFAULTS: FeesEarnedOptions = {
  title: 'Rentals by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFeesEarnedOptions(
  options: Partial<FeesEarnedOptions> = {},
): FeesEarnedOptions {
  const chosen = { ...FEES_EARNED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
