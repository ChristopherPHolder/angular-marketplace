/** What a market can choose about this widget. */
export interface AccountBalanceOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACCOUNT_BALANCE_DEFAULTS: AccountBalanceOptions = {
  title: 'Accounts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAccountBalanceOptions(
  options: Partial<AccountBalanceOptions> = {},
): AccountBalanceOptions {
  const chosen = { ...ACCOUNT_BALANCE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
