/** What a market can choose about this widget. */
export interface NextFilingOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_FILING_DEFAULTS: NextFilingOptions = {
  title: 'Next filing',
  link: 'Open the entry',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextFilingOptions(
  options: Partial<NextFilingOptions> = {},
): NextFilingOptions {
  return { ...NEXT_FILING_DEFAULTS, ...options };
}
