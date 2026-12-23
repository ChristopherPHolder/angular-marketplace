/** What a market can choose about this widget. */
export interface OpenReturnsOptions {
  readonly title: string;
  readonly most: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_RETURNS_DEFAULTS: OpenReturnsOptions = {
  title: 'Returns to answer',
  most: 3,
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readOpenReturnsOptions(
  options: Partial<OpenReturnsOptions> = {},
): OpenReturnsOptions {
  return { ...OPEN_RETURNS_DEFAULTS, ...options };
}
