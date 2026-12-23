/** What a market can choose about this widget. */
export interface FreeNumbersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FREE_NUMBERS_DEFAULTS: FreeNumbersOptions = {
  title: 'Number certificates',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFreeNumbersOptions(
  options: Partial<FreeNumbersOptions> = {},
): FreeNumbersOptions {
  const chosen = { ...FREE_NUMBERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
