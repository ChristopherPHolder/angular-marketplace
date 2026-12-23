/** What a market can choose about this widget. */
export interface WrongSizeReturnsOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const WRONG_SIZE_RETURNS_DEFAULTS: WrongSizeReturnsOptions = {
  title: 'Sizes that miss',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readWrongSizeReturnsOptions(
  options: Partial<WrongSizeReturnsOptions> = {},
): WrongSizeReturnsOptions {
  return { ...WRONG_SIZE_RETURNS_DEFAULTS, ...options };
}
