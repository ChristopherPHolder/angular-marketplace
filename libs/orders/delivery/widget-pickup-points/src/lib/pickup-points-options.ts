/** One line in the studio. */
export interface PickupPointsSpot {
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface PickupPointsOptions {
  readonly title: string;
  readonly spots: readonly PickupPointsSpot[];
}

export const PICKUP_POINTS_DEFAULTS: PickupPointsOptions = {
  title: 'Pick it up nearby',
  spots: [
    {
      name: 'Harlow Station',
      latitude: 53.5528,
      longitude: 10.0067,
      text: 'Lockers, open day and night',
    },
    {
      name: 'Tidewater Books',
      latitude: 53.5503,
      longitude: 9.9631,
      text: 'Monday to Saturday, nine to seven',
    },
    {
      name: 'Eastmere Market Hall',
      latitude: 53.5614,
      longitude: 10.0351,
      text: 'Every day until nine',
    },
    {
      name: 'Lower Quay Kiosk',
      latitude: 53.5446,
      longitude: 9.9812,
      text: 'Every day, seven to eleven',
    },
  ],
};

/** Fills the gaps. */
export function readPickupPointsOptions(
  options: Partial<PickupPointsOptions> = {},
): PickupPointsOptions {
  return { ...PICKUP_POINTS_DEFAULTS, ...options };
}
