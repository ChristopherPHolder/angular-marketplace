/** What a market can choose about this widget. */
export interface AccountMenuOptions {
  /** Groups with a heading for a column, or one row to swipe through. */
  readonly look: 'groups' | 'row';
}

export const ACCOUNT_MENU_DEFAULTS: AccountMenuOptions = { look: 'groups' };

/** Fills the gaps. */
export function readAccountMenuOptions(
  options: Partial<AccountMenuOptions> = {},
): AccountMenuOptions {
  return { ...ACCOUNT_MENU_DEFAULTS, ...options };
}
