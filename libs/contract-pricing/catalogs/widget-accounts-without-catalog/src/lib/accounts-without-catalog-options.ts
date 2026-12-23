/** What a market can choose about this widget. */
export interface AccountsWithoutCatalogOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACCOUNTS_WITHOUT_CATALOG_DEFAULTS: AccountsWithoutCatalogOptions =
  {
    title: 'Accounts to equip',
    count: 6,
    whenEmpty: 'say',
  };

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAccountsWithoutCatalogOptions(
  options: Partial<AccountsWithoutCatalogOptions> = {},
): AccountsWithoutCatalogOptions {
  const chosen = { ...ACCOUNTS_WITHOUT_CATALOG_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
