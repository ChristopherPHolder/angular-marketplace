/** One line in the studio. */
export interface DriftFoundThing {
  readonly name: string;
  readonly there: boolean;
}

/** What a market can choose about this widget. */
export interface DriftFoundOptions {
  readonly title: string;
  readonly rows: readonly DriftFoundThing[];
}

export const DRIFT_FOUND_DEFAULTS: DriftFoundOptions = {
  title: 'Environments in step',
  rows: [
    {
      name: 'Connections',
      there: true,
    },
    {
      name: 'Schedules',
      there: false,
    },
    {
      name: 'Field mappings',
      there: true,
    },
    {
      name: 'Secrets',
      there: false,
    },
  ],
};

/** Fills the gaps. */
export function readDriftFoundOptions(
  options: Partial<DriftFoundOptions> = {},
): DriftFoundOptions {
  return { ...DRIFT_FOUND_DEFAULTS, ...options };
}
