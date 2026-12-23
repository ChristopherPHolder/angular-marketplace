/** What a market can choose about this widget. */
export interface EmissionsTrendOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EMISSIONS_TREND_DEFAULTS: EmissionsTrendOptions = {
  title: 'Emissions measured',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readEmissionsTrendOptions(
  options: Partial<EmissionsTrendOptions> = {},
): EmissionsTrendOptions {
  const chosen = { ...EMISSIONS_TREND_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
