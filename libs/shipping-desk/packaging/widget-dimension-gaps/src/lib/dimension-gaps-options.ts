/** What a market can choose about this widget. */
export interface DimensionGapsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DIMENSION_GAPS_DEFAULTS: DimensionGapsOptions = {
  title: 'Missing dimensions',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDimensionGapsOptions(
  options: Partial<DimensionGapsOptions> = {},
): DimensionGapsOptions {
  const chosen = { ...DIMENSION_GAPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
