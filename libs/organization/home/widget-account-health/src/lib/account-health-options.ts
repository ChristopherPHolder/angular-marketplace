/** What a market can choose about this widget. */
export interface AccountHealthOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACCOUNT_HEALTH_DEFAULTS: AccountHealthOptions = {
  title: 'Companies by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAccountHealthOptions(
  options: Partial<AccountHealthOptions> = {},
): AccountHealthOptions {
  const chosen = { ...ACCOUNT_HEALTH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
