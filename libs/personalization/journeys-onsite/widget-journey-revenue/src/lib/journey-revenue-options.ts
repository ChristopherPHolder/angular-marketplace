/** What a market can choose about this widget. */
export interface JourneyRevenueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const JOURNEY_REVENUE_DEFAULTS: JourneyRevenueOptions = {
  title: 'Journey revenue',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readJourneyRevenueOptions(
  options: Partial<JourneyRevenueOptions> = {},
): JourneyRevenueOptions {
  const chosen = { ...JOURNEY_REVENUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
