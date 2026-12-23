/** What a market can choose about this widget. */
export interface FalseDeclinesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FALSE_DECLINES_DEFAULTS: FalseDeclinesOptions = {
  title: 'Declines to check',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFalseDeclinesOptions(
  options: Partial<FalseDeclinesOptions> = {},
): FalseDeclinesOptions {
  const chosen = { ...FALSE_DECLINES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
