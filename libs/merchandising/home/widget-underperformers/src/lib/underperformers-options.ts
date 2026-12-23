/** What a market can choose about this widget. */
export interface UnderperformersOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNDERPERFORMERS_DEFAULTS: UnderperformersOptions = {
  title: 'Underperformers',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readUnderperformersOptions(
  options: Partial<UnderperformersOptions> = {},
): UnderperformersOptions {
  return { ...UNDERPERFORMERS_DEFAULTS, ...options };
}
