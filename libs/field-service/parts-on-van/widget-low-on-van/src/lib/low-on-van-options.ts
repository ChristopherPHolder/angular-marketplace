/** What a market can choose about this widget. */
export interface LowOnVanOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOW_ON_VAN_DEFAULTS: LowOnVanOptions = {
  title: 'Low on the van',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLowOnVanOptions(
  options: Partial<LowOnVanOptions> = {},
): LowOnVanOptions {
  const chosen = { ...LOW_ON_VAN_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
