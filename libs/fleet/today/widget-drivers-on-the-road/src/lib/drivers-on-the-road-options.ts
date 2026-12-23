/** What a market can choose about this widget. */
export interface DriversOnTheRoadOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DRIVERS_ON_THE_ROAD_DEFAULTS: DriversOnTheRoadOptions = {
  title: 'Drivers on the road',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDriversOnTheRoadOptions(
  options: Partial<DriversOnTheRoadOptions> = {},
): DriversOnTheRoadOptions {
  const chosen = { ...DRIVERS_ON_THE_ROAD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
