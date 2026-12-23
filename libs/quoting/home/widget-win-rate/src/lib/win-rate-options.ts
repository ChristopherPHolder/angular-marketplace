/** What a market can choose about this widget. */
export interface WinRateOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const WIN_RATE_DEFAULTS: WinRateOptions = {
  title: 'Win rate',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readWinRateOptions(
  options: Partial<WinRateOptions> = {},
): WinRateOptions {
  return { ...WIN_RATE_DEFAULTS, ...options };
}
