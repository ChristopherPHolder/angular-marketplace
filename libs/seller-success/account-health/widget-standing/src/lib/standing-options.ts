/** What a market can choose about this widget. */
export interface StandingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STANDING_DEFAULTS: StandingOptions = {
  title: 'Sellers by standing',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStandingOptions(
  options: Partial<StandingOptions> = {},
): StandingOptions {
  const chosen = { ...STANDING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
