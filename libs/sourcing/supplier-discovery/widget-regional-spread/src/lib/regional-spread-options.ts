/** What a market can choose about this widget. */
export interface RegionalSpreadOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REGIONAL_SPREAD_DEFAULTS: RegionalSpreadOptions = {
  title: 'Where suppliers are',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRegionalSpreadOptions(
  options: Partial<RegionalSpreadOptions> = {},
): RegionalSpreadOptions {
  const chosen = { ...REGIONAL_SPREAD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
