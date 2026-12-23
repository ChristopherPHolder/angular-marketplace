/** What a market can choose about this widget. */
export interface DeprecatedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEPRECATED_DEFAULTS: DeprecatedOptions = {
  title: 'Being retired',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDeprecatedOptions(
  options: Partial<DeprecatedOptions> = {},
): DeprecatedOptions {
  const chosen = { ...DEPRECATED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
