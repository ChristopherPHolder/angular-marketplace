/** What a market can choose about this widget. */
export interface LargeLossesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LARGE_LOSSES_DEFAULTS: LargeLossesOptions = {
  title: 'Large losses',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLargeLossesOptions(
  options: Partial<LargeLossesOptions> = {},
): LargeLossesOptions {
  const chosen = { ...LARGE_LOSSES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
