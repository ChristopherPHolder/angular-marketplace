/** What a market can choose about this widget. */
export interface OutagesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OUTAGES_DEFAULTS: OutagesOptions = {
  title: 'Paused providers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOutagesOptions(
  options: Partial<OutagesOptions> = {},
): OutagesOptions {
  const chosen = { ...OUTAGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
