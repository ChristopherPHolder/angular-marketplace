/** What a market can choose about this widget. */
export interface OutflowsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OUTFLOWS_DEFAULTS: OutflowsOptions = {
  title: 'Entries to post',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOutflowsOptions(
  options: Partial<OutflowsOptions> = {},
): OutflowsOptions {
  const chosen = { ...OUTFLOWS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
