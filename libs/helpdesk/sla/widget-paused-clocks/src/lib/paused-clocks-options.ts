/** What a market can choose about this widget. */
export interface PausedClocksOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PAUSED_CLOCKS_DEFAULTS: PausedClocksOptions = {
  title: 'Paused clocks',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPausedClocksOptions(
  options: Partial<PausedClocksOptions> = {},
): PausedClocksOptions {
  const chosen = { ...PAUSED_CLOCKS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
