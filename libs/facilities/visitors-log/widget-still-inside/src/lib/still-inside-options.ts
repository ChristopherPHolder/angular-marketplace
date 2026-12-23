/** What a market can choose about this widget. */
export interface StillInsideOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STILL_INSIDE_DEFAULTS: StillInsideOptions = {
  title: 'Still inside',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStillInsideOptions(
  options: Partial<StillInsideOptions> = {},
): StillInsideOptions {
  const chosen = { ...STILL_INSIDE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
