/** What a market can choose about this widget. */
export interface UnusedFactsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNUSED_FACTS_DEFAULTS: UnusedFactsOptions = {
  title: 'Unused facts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnusedFactsOptions(
  options: Partial<UnusedFactsOptions> = {},
): UnusedFactsOptions {
  const chosen = { ...UNUSED_FACTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
