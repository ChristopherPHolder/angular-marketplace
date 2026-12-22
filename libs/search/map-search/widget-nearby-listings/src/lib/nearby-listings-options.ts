/** What a market can choose about this widget. */
export interface NearbyListingsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEARBY_LISTINGS_DEFAULTS: NearbyListingsOptions = {
  title: 'Around here',
  count: 12,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNearbyListingsOptions(
  options: Partial<NearbyListingsOptions> = {},
): NearbyListingsOptions {
  const chosen = { ...NEARBY_LISTINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(50, Math.max(1, chosen.count)),
  };
}
