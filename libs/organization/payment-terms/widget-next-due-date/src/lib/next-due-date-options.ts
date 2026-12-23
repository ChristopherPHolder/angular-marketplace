/** What a market can choose about this widget. */
export interface NextDueDateOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_DUE_DATE_DEFAULTS: NextDueDateOptions = {
  title: 'Next payment due',
  link: 'Open the bill',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextDueDateOptions(
  options: Partial<NextDueDateOptions> = {},
): NextDueDateOptions {
  return { ...NEXT_DUE_DATE_DEFAULTS, ...options };
}
