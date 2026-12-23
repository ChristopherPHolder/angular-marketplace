/** What a market can choose about this widget. */
export interface PromisesDueOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PROMISES_DUE_DEFAULTS: PromisesDueOptions = {
  title: 'Next promise due',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPromisesDueOptions(
  options: Partial<PromisesDueOptions> = {},
): PromisesDueOptions {
  return { ...PROMISES_DUE_DEFAULTS, ...options };
}
