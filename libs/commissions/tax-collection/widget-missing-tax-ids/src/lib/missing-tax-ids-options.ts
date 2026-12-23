/** One line in the studio. */
export interface MissingTaxIdsThing {
  readonly name: string;
  readonly there: boolean;
}

/** What a market can choose about this widget. */
export interface MissingTaxIdsOptions {
  readonly title: string;
  readonly rows: readonly MissingTaxIdsThing[];
}

export const MISSING_TAX_IDS_DEFAULTS: MissingTaxIdsOptions = {
  title: 'Tax numbers',
  rows: [
    {
      name: 'Companies',
      there: true,
    },
    {
      name: 'Sole traders',
      there: false,
    },
    {
      name: 'Sellers abroad',
      there: false,
    },
    {
      name: 'Charities',
      there: true,
    },
  ],
};

/** Fills the gaps. */
export function readMissingTaxIdsOptions(
  options: Partial<MissingTaxIdsOptions> = {},
): MissingTaxIdsOptions {
  return { ...MISSING_TAX_IDS_DEFAULTS, ...options };
}
