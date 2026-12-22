/** What a market can choose about this widget. */
export interface DocumentsOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DOCUMENTS_DEFAULTS: DocumentsOptions = {
  title: 'Documents',
  attribute: 'documents',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readDocumentsOptions(
  options: Partial<DocumentsOptions> = {},
): DocumentsOptions {
  return { ...DOCUMENTS_DEFAULTS, ...options };
}
