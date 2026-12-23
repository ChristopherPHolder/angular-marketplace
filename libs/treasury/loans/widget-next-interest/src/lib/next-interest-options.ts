/** What a market can choose about this widget. */
export interface NextInterestOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_INTEREST_DEFAULTS: NextInterestOptions = {
  title: 'Next interest date',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextInterestOptions(
  options: Partial<NextInterestOptions> = {},
): NextInterestOptions {
  return { ...NEXT_INTEREST_DEFAULTS, ...options };
}
