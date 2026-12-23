/** What a market can choose about this widget. */
export interface RedeemedTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REDEEMED_TODAY_DEFAULTS: RedeemedTodayOptions = {
  title: 'Redeemed offers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRedeemedTodayOptions(
  options: Partial<RedeemedTodayOptions> = {},
): RedeemedTodayOptions {
  const chosen = { ...REDEEMED_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
