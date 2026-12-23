/** What a market can choose about this widget. */
export interface LongTailOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LONG_TAIL_DEFAULTS: LongTailOptions = {
  title: 'The long tail',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readLongTailOptions(
  options: Partial<LongTailOptions> = {},
): LongTailOptions {
  return { ...LONG_TAIL_DEFAULTS, ...options };
}
