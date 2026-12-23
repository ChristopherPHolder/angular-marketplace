/** What a market can choose about this widget. */
export interface ActivityTickerOptions {
  readonly title: string;
  readonly seconds: number;
}

export const ACTIVITY_TICKER_DEFAULTS: ActivityTickerOptions = {
  title: 'Just now',
  seconds: 60,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readActivityTickerOptions(
  options: Partial<ActivityTickerOptions> = {},
): ActivityTickerOptions {
  const chosen = { ...ACTIVITY_TICKER_DEFAULTS, ...options };
  return {
    ...chosen,
    seconds: Math.min(180, Math.max(20, chosen.seconds)),
  };
}
