/** What a market can choose about this widget. */
export interface NextRoundOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_ROUND_DEFAULTS: NextRoundOptions = {
  title: 'Next round',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextRoundOptions(
  options: Partial<NextRoundOptions> = {},
): NextRoundOptions {
  return { ...NEXT_ROUND_DEFAULTS, ...options };
}
