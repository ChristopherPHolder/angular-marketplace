/** What a market can choose about this widget. */
export interface NextShortfallOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_SHORTFALL_DEFAULTS: NextShortfallOptions = {
  title: 'Next forecast step',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNextShortfallOptions(
  options: Partial<NextShortfallOptions> = {},
): NextShortfallOptions {
  const chosen = { ...NEXT_SHORTFALL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
