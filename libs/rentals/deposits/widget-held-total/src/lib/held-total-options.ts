/** What a market can choose about this widget. */
export interface HeldTotalOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HELD_TOTAL_DEFAULTS: HeldTotalOptions = {
  title: 'Money by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHeldTotalOptions(
  options: Partial<HeldTotalOptions> = {},
): HeldTotalOptions {
  const chosen = { ...HELD_TOTAL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
