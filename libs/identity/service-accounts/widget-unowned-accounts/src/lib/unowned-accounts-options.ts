/** What a market can choose about this widget. */
export interface UnownedAccountsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNOWNED_ACCOUNTS_DEFAULTS: UnownedAccountsOptions = {
  title: 'Unowned accounts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnownedAccountsOptions(
  options: Partial<UnownedAccountsOptions> = {},
): UnownedAccountsOptions {
  const chosen = { ...UNOWNED_ACCOUNTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
