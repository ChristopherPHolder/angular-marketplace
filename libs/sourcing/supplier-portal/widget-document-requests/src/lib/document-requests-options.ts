/** One line in the studio. */
export interface DocumentRequestsThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface DocumentRequestsOptions {
  readonly title: string;
  readonly rows: readonly DocumentRequestsThing[];
}

export const DOCUMENT_REQUESTS_DEFAULTS: DocumentRequestsOptions = {
  title: 'Documents we ask for',
  rows: [
    {
      name: 'Tax certificate',
      text: 'Not older than a year',
    },
    {
      name: 'Insurance',
      text: 'With the sum covered',
    },
    {
      name: 'Bank details',
      text: 'On company paper',
    },
  ],
};

/** Fills the gaps. */
export function readDocumentRequestsOptions(
  options: Partial<DocumentRequestsOptions> = {},
): DocumentRequestsOptions {
  return { ...DOCUMENT_REQUESTS_DEFAULTS, ...options };
}
