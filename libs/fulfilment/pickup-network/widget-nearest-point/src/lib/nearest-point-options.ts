/** What a market can choose about this widget. */
export interface NearestPointOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEAREST_POINT_DEFAULTS: NearestPointOptions = {
  title: 'Pickup points',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNearestPointOptions(
  options: Partial<NearestPointOptions> = {},
): NearestPointOptions {
  const chosen = { ...NEAREST_POINT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
