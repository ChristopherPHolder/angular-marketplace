/** What a market can choose about this widget. */
export interface OutdatedClausesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OUTDATED_CLAUSES_DEFAULTS: OutdatedClausesOptions = {
  title: 'Templates to review',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOutdatedClausesOptions(
  options: Partial<OutdatedClausesOptions> = {},
): OutdatedClausesOptions {
  const chosen = { ...OUTDATED_CLAUSES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
