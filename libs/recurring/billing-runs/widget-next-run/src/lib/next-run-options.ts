/** What a market can choose about this widget. */
export interface NextRunOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_RUN_DEFAULTS: NextRunOptions = {
  title: 'Next billing run',
  link: 'See the subscription',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextRunOptions(
  options: Partial<NextRunOptions> = {},
): NextRunOptions {
  return { ...NEXT_RUN_DEFAULTS, ...options };
}
