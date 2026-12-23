/** What a market can choose about this widget. */
export interface OverboughtOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERBOUGHT_DEFAULTS: OverboughtOptions = {
  title: 'Overbought',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverboughtOptions(
  options: Partial<OverboughtOptions> = {},
): OverboughtOptions {
  const chosen = { ...OVERBOUGHT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
