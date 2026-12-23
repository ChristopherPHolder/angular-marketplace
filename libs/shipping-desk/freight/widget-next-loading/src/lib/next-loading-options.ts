/** What a market can choose about this widget. */
export interface NextLoadingOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_LOADING_DEFAULTS: NextLoadingOptions = {
  title: 'Next loading',
  link: 'Open the shipment',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextLoadingOptions(
  options: Partial<NextLoadingOptions> = {},
): NextLoadingOptions {
  return { ...NEXT_LOADING_DEFAULTS, ...options };
}
