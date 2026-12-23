/** What a market can choose about this widget. */
export interface HeldListingsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HELD_LISTINGS_DEFAULTS: HeldListingsOptions = {
  title: 'Held listings',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHeldListingsOptions(
  options: Partial<HeldListingsOptions> = {},
): HeldListingsOptions {
  const chosen = { ...HELD_LISTINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
