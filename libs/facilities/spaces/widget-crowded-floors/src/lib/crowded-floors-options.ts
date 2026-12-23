/** What a market can choose about this widget. */
export interface CrowdedFloorsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CROWDED_FLOORS_DEFAULTS: CrowdedFloorsOptions = {
  title: 'Bookings by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCrowdedFloorsOptions(
  options: Partial<CrowdedFloorsOptions> = {},
): CrowdedFloorsOptions {
  const chosen = { ...CROWDED_FLOORS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
