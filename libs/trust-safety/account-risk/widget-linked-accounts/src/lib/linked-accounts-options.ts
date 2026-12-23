/** What a market can choose about this widget. */
export interface LinkedAccountsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LINKED_ACCOUNTS_DEFAULTS: LinkedAccountsOptions = {
  title: 'Linked accounts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLinkedAccountsOptions(
  options: Partial<LinkedAccountsOptions> = {},
): LinkedAccountsOptions {
  const chosen = { ...LINKED_ACCOUNTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
