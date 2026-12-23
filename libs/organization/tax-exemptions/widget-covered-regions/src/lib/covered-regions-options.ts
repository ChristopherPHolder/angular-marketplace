/** What a market can choose about this widget. */
export interface CoveredRegionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COVERED_REGIONS_DEFAULTS: CoveredRegionsOptions = {
  title: 'Certificates by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCoveredRegionsOptions(
  options: Partial<CoveredRegionsOptions> = {},
): CoveredRegionsOptions {
  const chosen = { ...COVERED_REGIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
