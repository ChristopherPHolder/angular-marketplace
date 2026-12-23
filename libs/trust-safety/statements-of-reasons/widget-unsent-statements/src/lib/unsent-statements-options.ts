/** What a market can choose about this widget. */
export interface UnsentStatementsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNSENT_STATEMENTS_DEFAULTS: UnsentStatementsOptions = {
  title: 'Unsent statements',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnsentStatementsOptions(
  options: Partial<UnsentStatementsOptions> = {},
): UnsentStatementsOptions {
  const chosen = { ...UNSENT_STATEMENTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
