/** What a market can choose about this widget. */
export interface PremiumTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PREMIUM_TODAY_DEFAULTS: PremiumTodayOptions = {
  title: 'Premiums by product',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPremiumTodayOptions(
  options: Partial<PremiumTodayOptions> = {},
): PremiumTodayOptions {
  const chosen = { ...PREMIUM_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
