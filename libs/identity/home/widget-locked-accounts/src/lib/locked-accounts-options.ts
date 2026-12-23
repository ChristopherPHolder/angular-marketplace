/** What a market can choose about this widget. */
export interface LockedAccountsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOCKED_ACCOUNTS_DEFAULTS: LockedAccountsOptions = {
  title: 'Locked accounts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLockedAccountsOptions(
  options: Partial<LockedAccountsOptions> = {},
): LockedAccountsOptions {
  const chosen = { ...LOCKED_ACCOUNTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
