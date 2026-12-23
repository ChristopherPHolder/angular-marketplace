/** What a market can choose about this widget. */
export interface BrokenFamiliesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BROKEN_FAMILIES_DEFAULTS: BrokenFamiliesOptions = {
  title: 'Sets without all parts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBrokenFamiliesOptions(
  options: Partial<BrokenFamiliesOptions> = {},
): BrokenFamiliesOptions {
  const chosen = { ...BROKEN_FAMILIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
