/** What a market can choose about this widget. */
export interface InflowsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const INFLOWS_DEFAULTS: InflowsOptions = {
  title: 'Inflows and outflows',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readInflowsOptions(
  options: Partial<InflowsOptions> = {},
): InflowsOptions {
  const chosen = { ...INFLOWS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
