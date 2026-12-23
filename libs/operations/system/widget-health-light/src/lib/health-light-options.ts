/** One line in the studio. */
export interface HealthLightThing {
  readonly name: string;
  readonly there: boolean;
}

/** What a market can choose about this widget. */
export interface HealthLightOptions {
  readonly title: string;
  readonly rows: readonly HealthLightThing[];
}

export const HEALTH_LIGHT_DEFAULTS: HealthLightOptions = {
  title: 'System health',
  rows: [
    {
      name: 'Search',
      there: true,
    },
    {
      name: 'Checkout',
      there: true,
    },
    {
      name: 'Messages',
      there: true,
    },
    {
      name: 'Imports',
      there: false,
    },
  ],
};

/** Fills the gaps. */
export function readHealthLightOptions(
  options: Partial<HealthLightOptions> = {},
): HealthLightOptions {
  return { ...HEALTH_LIGHT_DEFAULTS, ...options };
}
