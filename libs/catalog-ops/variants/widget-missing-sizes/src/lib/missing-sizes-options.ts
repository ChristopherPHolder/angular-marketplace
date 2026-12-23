/** What a market can choose about this widget. */
export interface MissingSizesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_SIZES_DEFAULTS: MissingSizesOptions = {
  title: 'Items by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingSizesOptions(
  options: Partial<MissingSizesOptions> = {},
): MissingSizesOptions {
  const chosen = { ...MISSING_SIZES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
