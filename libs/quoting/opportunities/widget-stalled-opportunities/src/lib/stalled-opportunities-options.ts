/** What a market can choose about this widget. */
export interface StalledOpportunitiesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STALLED_OPPORTUNITIES_DEFAULTS: StalledOpportunitiesOptions = {
  title: 'Gone quiet',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStalledOpportunitiesOptions(
  options: Partial<StalledOpportunitiesOptions> = {},
): StalledOpportunitiesOptions {
  const chosen = { ...STALLED_OPPORTUNITIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
