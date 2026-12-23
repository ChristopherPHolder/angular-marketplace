/** What a market can choose about this widget. */
export interface CheaperElsewhereOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHEAPER_ELSEWHERE_DEFAULTS: CheaperElsewhereOptions = {
  title: 'Lowest prices on the market',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCheaperElsewhereOptions(
  options: Partial<CheaperElsewhereOptions> = {},
): CheaperElsewhereOptions {
  const chosen = { ...CHEAPER_ELSEWHERE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
