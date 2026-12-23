/** What a market can choose about this widget. */
export interface PartsUsedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PARTS_USED_DEFAULTS: PartsUsedOptions = {
  title: 'Parts by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPartsUsedOptions(
  options: Partial<PartsUsedOptions> = {},
): PartsUsedOptions {
  const chosen = { ...PARTS_USED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
