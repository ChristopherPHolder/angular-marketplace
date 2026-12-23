/** What a market can choose about this widget. */
export interface IncompleteTradersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const INCOMPLETE_TRADERS_DEFAULTS: IncompleteTradersOptions = {
  title: 'Incomplete traders',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readIncompleteTradersOptions(
  options: Partial<IncompleteTradersOptions> = {},
): IncompleteTradersOptions {
  const chosen = { ...INCOMPLETE_TRADERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
