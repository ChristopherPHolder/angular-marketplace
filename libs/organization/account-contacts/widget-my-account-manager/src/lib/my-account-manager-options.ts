/** What a market can choose about this widget. */
export interface MyAccountManagerOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_ACCOUNT_MANAGER_DEFAULTS: MyAccountManagerOptions = {
  title: 'Your account manager',
  count: 1,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyAccountManagerOptions(
  options: Partial<MyAccountManagerOptions> = {},
): MyAccountManagerOptions {
  const chosen = { ...MY_ACCOUNT_MANAGER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
