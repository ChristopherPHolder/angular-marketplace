/** What a market can choose about this widget. */
export interface NextChangeOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_CHANGE_DEFAULTS: NextChangeOptions = {
  title: 'Next change of terms',
  link: 'Read the terms',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextChangeOptions(
  options: Partial<NextChangeOptions> = {},
): NextChangeOptions {
  return { ...NEXT_CHANGE_DEFAULTS, ...options };
}
