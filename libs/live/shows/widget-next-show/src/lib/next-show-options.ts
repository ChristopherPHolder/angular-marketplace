/** What a market can choose about this widget. */
export interface NextShowOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_SHOW_DEFAULTS: NextShowOptions = {
  title: 'Next show',
  link: 'Have a look',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readNextShowOptions(
  options: Partial<NextShowOptions> = {},
): NextShowOptions {
  return { ...NEXT_SHOW_DEFAULTS, ...options };
}
