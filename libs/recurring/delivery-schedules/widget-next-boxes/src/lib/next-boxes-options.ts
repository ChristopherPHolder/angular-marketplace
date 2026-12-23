/** What a market can choose about this widget. */
export interface NextBoxesOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_BOXES_DEFAULTS: NextBoxesOptions = {
  title: 'Next box ships',
  link: 'See the subscription',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextBoxesOptions(
  options: Partial<NextBoxesOptions> = {},
): NextBoxesOptions {
  return { ...NEXT_BOXES_DEFAULTS, ...options };
}
