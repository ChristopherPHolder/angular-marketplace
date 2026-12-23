/** What a market can choose about this widget. */
export interface NextCallOffOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_CALL_OFF_DEFAULTS: NextCallOffOptions = {
  title: 'Next call-off',
  link: 'See the order',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextCallOffOptions(
  options: Partial<NextCallOffOptions> = {},
): NextCallOffOptions {
  return { ...NEXT_CALL_OFF_DEFAULTS, ...options };
}
