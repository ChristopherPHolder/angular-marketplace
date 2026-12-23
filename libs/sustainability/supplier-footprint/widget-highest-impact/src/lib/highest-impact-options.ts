/** What a market can choose about this widget. */
export interface HighestImpactOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HIGHEST_IMPACT_DEFAULTS: HighestImpactOptions = {
  title: 'Suppliers to look at first',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHighestImpactOptions(
  options: Partial<HighestImpactOptions> = {},
): HighestImpactOptions {
  const chosen = { ...HIGHEST_IMPACT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
