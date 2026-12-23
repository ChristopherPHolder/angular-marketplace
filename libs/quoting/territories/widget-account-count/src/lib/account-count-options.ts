/** What a market can choose about this widget. */
export interface AccountCountOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACCOUNT_COUNT_DEFAULTS: AccountCountOptions = {
  title: 'Accounts by city',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAccountCountOptions(
  options: Partial<AccountCountOptions> = {},
): AccountCountOptions {
  const chosen = { ...ACCOUNT_COUNT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
