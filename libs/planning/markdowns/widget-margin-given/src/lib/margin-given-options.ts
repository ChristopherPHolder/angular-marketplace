/** What a market can choose about this widget. */
export interface MarginGivenOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MARGIN_GIVEN_DEFAULTS: MarginGivenOptions = {
  title: 'Plans by period',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMarginGivenOptions(
  options: Partial<MarginGivenOptions> = {},
): MarginGivenOptions {
  const chosen = { ...MARGIN_GIVEN_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
