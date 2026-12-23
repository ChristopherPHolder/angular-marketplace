/** What a market can choose about this widget. */
export interface ClosingDateOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLOSING_DATE_DEFAULTS: ClosingDateOptions = {
  title: 'Closes in',
  link: 'Open the questionnaire',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readClosingDateOptions(
  options: Partial<ClosingDateOptions> = {},
): ClosingDateOptions {
  return { ...CLOSING_DATE_DEFAULTS, ...options };
}
