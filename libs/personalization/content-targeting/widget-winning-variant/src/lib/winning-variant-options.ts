/** What a market can choose about this widget. */
export interface WinningVariantOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WINNING_VARIANT_DEFAULTS: WinningVariantOptions = {
  title: 'Winning variants',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWinningVariantOptions(
  options: Partial<WinningVariantOptions> = {},
): WinningVariantOptions {
  const chosen = { ...WINNING_VARIANT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
