/** One line in the studio. */
export interface MissingDocumentsThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface MissingDocumentsOptions {
  readonly title: string;
  readonly rows: readonly MissingDocumentsThing[];
}

export const MISSING_DOCUMENTS_DEFAULTS: MissingDocumentsOptions = {
  title: 'Documents every account needs',
  rows: [
    {
      name: 'Framework agreement',
      text: 'Signed by both sides',
    },
    {
      name: 'Company register entry',
      text: 'Not older than a year',
    },
    {
      name: 'Direct debit mandate',
      text: 'If paying by debit',
    },
  ],
};

/** Fills the gaps. */
export function readMissingDocumentsOptions(
  options: Partial<MissingDocumentsOptions> = {},
): MissingDocumentsOptions {
  return { ...MISSING_DOCUMENTS_DEFAULTS, ...options };
}
