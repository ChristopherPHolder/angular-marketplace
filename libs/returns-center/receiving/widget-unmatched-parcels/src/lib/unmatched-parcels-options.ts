/** What a market can choose about this widget. */
export interface UnmatchedParcelsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNMATCHED_PARCELS_DEFAULTS: UnmatchedParcelsOptions = {
  title: 'Unmatched parcels',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnmatchedParcelsOptions(
  options: Partial<UnmatchedParcelsOptions> = {},
): UnmatchedParcelsOptions {
  const chosen = { ...UNMATCHED_PARCELS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
