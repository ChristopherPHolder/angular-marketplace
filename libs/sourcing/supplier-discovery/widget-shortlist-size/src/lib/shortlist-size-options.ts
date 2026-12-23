/** What a market can choose about this widget. */
export interface ShortlistSizeOptions {
  readonly title: string;
  readonly target: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SHORTLIST_SIZE_DEFAULTS: ShortlistSizeOptions = {
  title: 'Shortlist filled',
  target: 10,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readShortlistSizeOptions(
  options: Partial<ShortlistSizeOptions> = {},
): ShortlistSizeOptions {
  const chosen = { ...SHORTLIST_SIZE_DEFAULTS, ...options };
  return {
    ...chosen,
    target: Math.min(100, Math.max(1, chosen.target)),
  };
}
