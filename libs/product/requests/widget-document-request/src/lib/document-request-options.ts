/** What a market can choose about this widget. */
export interface DocumentRequestOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DOCUMENT_REQUEST_DEFAULTS: DocumentRequestOptions = {
  title: 'Ask for a document',
  text: 'Manuals, certificates and receipts can often be found.',
  submit: 'Ask for it',
  thanks: 'The seller knows what you need',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readDocumentRequestOptions(
  options: Partial<DocumentRequestOptions> = {},
): DocumentRequestOptions {
  return { ...DOCUMENT_REQUEST_DEFAULTS, ...options };
}
