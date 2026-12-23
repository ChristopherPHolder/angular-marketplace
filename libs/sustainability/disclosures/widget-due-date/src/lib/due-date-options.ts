/** What a market can choose about this widget. */
export interface DueDateOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUE_DATE_DEFAULTS: DueDateOptions = {
  title: 'Disclosure due',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDueDateOptions(
  options: Partial<DueDateOptions> = {},
): DueDateOptions {
  return { ...DUE_DATE_DEFAULTS, ...options };
}
