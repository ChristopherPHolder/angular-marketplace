/** One line in the studio. */
export interface UnmappedFieldsThing {
  readonly name: string;
  readonly there: boolean;
}

/** What a market can choose about this widget. */
export interface UnmappedFieldsOptions {
  readonly title: string;
  readonly rows: readonly UnmappedFieldsThing[];
}

export const UNMAPPED_FIELDS_DEFAULTS: UnmappedFieldsOptions = {
  title: 'Fields mapped',
  rows: [
    {
      name: 'Title',
      there: true,
    },
    {
      name: 'Price',
      there: true,
    },
    {
      name: 'Colour',
      there: false,
    },
    {
      name: 'Weight',
      there: false,
    },
    {
      name: 'Stock',
      there: true,
    },
    {
      name: 'Warranty',
      there: false,
    },
  ],
};

/** Fills the gaps. */
export function readUnmappedFieldsOptions(
  options: Partial<UnmappedFieldsOptions> = {},
): UnmappedFieldsOptions {
  return { ...UNMAPPED_FIELDS_DEFAULTS, ...options };
}
