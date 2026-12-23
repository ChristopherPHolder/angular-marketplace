/** What a market can choose about this widget. */
export interface NextTaxReturnOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_TAX_RETURN_DEFAULTS: NextTaxReturnOptions = {
  title: 'Next tax return',
  link: 'All tax returns',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextTaxReturnOptions(
  options: Partial<NextTaxReturnOptions> = {},
): NextTaxReturnOptions {
  return { ...NEXT_TAX_RETURN_DEFAULTS, ...options };
}
