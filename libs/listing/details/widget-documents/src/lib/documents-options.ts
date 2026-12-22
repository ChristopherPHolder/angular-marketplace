/** What a market can choose about this widget. */
export interface DocumentsOptions {
  readonly title: string;
  readonly attribute: string;
}

export const DOCUMENTS_DEFAULTS: DocumentsOptions = {
  title: 'Documents',
  attribute: 'documents',
};

/** Fills the gaps. */
export function readDocumentsOptions(
  options: Partial<DocumentsOptions> = {},
): DocumentsOptions {
  return { ...DOCUMENTS_DEFAULTS, ...options };
}
