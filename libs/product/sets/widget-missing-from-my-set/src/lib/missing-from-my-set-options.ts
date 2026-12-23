/** What a market can choose about this widget. */
export interface MissingFromMySetOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_FROM_MY_SET_DEFAULTS: MissingFromMySetOptions = {
  title: 'What is still missing?',
  attribute: 'set-parts',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readMissingFromMySetOptions(
  options: Partial<MissingFromMySetOptions> = {},
): MissingFromMySetOptions {
  return { ...MISSING_FROM_MY_SET_DEFAULTS, ...options };
}
