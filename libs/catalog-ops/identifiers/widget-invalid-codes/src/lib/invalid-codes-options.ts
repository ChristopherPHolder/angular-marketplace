/** What a market can choose about this widget. */
export interface InvalidCodesOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const INVALID_CODES_DEFAULTS: InvalidCodesOptions = {
  title: 'Check your barcodes',
  text: 'A barcode of thirteen digits must end with the right check digit.',
  link: 'See identifiers',
  path: 'catalog-ops/identifiers',
  canClose: true,
};

/** Fills the gaps. */
export function readInvalidCodesOptions(
  options: Partial<InvalidCodesOptions> = {},
): InvalidCodesOptions {
  return { ...INVALID_CODES_DEFAULTS, ...options };
}
