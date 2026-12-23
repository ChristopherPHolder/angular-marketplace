/** What a market can choose about this widget. */
export interface UncoveredRegionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNCOVERED_REGIONS_DEFAULTS: UncoveredRegionsOptions = {
  title: 'Uncovered regions',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUncoveredRegionsOptions(
  options: Partial<UncoveredRegionsOptions> = {},
): UncoveredRegionsOptions {
  const chosen = { ...UNCOVERED_REGIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
