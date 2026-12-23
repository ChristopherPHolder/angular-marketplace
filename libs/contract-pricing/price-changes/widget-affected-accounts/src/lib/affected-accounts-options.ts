/** What a market can choose about this widget. */
export interface AffectedAccountsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AFFECTED_ACCOUNTS_DEFAULTS: AffectedAccountsOptions = {
  title: 'Lists that will change',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAffectedAccountsOptions(
  options: Partial<AffectedAccountsOptions> = {},
): AffectedAccountsOptions {
  const chosen = { ...AFFECTED_ACCOUNTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
