/** One line in the studio. */
export interface ServiceStatusNowThing {
  readonly name: string;
  readonly there: boolean;
}

/** What a market can choose about this widget. */
export interface ServiceStatusNowOptions {
  readonly title: string;
  readonly rows: readonly ServiceStatusNowThing[];
}

export const SERVICE_STATUS_NOW_DEFAULTS: ServiceStatusNowOptions = {
  title: 'Service status',
  rows: [
    {
      name: 'Website',
      there: true,
    },
    {
      name: 'Payments',
      there: true,
    },
    {
      name: 'Search',
      there: true,
    },
    {
      name: 'Messages',
      there: false,
    },
  ],
};

/** Fills the gaps. */
export function readServiceStatusNowOptions(
  options: Partial<ServiceStatusNowOptions> = {},
): ServiceStatusNowOptions {
  return { ...SERVICE_STATUS_NOW_DEFAULTS, ...options };
}
