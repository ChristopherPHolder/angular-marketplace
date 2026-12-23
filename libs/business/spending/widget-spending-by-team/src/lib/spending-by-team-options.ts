/** What a market can choose about this widget. */
export interface SpendingByTeamOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SPENDING_BY_TEAM_DEFAULTS: SpendingByTeamOptions = {
  title: 'Spending by team',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSpendingByTeamOptions(
  options: Partial<SpendingByTeamOptions> = {},
): SpendingByTeamOptions {
  const chosen = { ...SPENDING_BY_TEAM_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
