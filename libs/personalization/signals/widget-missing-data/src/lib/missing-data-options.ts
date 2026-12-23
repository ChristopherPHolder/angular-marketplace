/** One line in the studio. */
export interface MissingDataThing {
  readonly name: string;
  readonly there: boolean;
}

/** What a market can choose about this widget. */
export interface MissingDataOptions {
  readonly title: string;
  readonly rows: readonly MissingDataThing[];
}

export const MISSING_DATA_DEFAULTS: MissingDataOptions = {
  title: 'Signals arriving',
  rows: [
    {
      name: 'Page views',
      there: true,
    },
    {
      name: 'Searches',
      there: true,
    },
    {
      name: 'Saved items',
      there: true,
    },
    {
      name: 'Location',
      there: false,
    },
    {
      name: 'Newsletter opens',
      there: false,
    },
  ],
};

/** Fills the gaps. */
export function readMissingDataOptions(
  options: Partial<MissingDataOptions> = {},
): MissingDataOptions {
  return { ...MISSING_DATA_DEFAULTS, ...options };
}
