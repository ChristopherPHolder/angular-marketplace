/** What a market can choose about this widget. */
export interface VehiclesOffTheRoadOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const VEHICLES_OFF_THE_ROAD_DEFAULTS: VehiclesOffTheRoadOptions = {
  title: 'Vehicles to look after',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readVehiclesOffTheRoadOptions(
  options: Partial<VehiclesOffTheRoadOptions> = {},
): VehiclesOffTheRoadOptions {
  const chosen = { ...VEHICLES_OFF_THE_ROAD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
