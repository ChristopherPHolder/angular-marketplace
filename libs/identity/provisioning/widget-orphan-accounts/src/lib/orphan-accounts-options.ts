/** What a market can choose about this widget. */
export interface OrphanAccountsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ORPHAN_ACCOUNTS_DEFAULTS: OrphanAccountsOptions = {
  title: 'Orphan accounts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOrphanAccountsOptions(
  options: Partial<OrphanAccountsOptions> = {},
): OrphanAccountsOptions {
  const chosen = { ...ORPHAN_ACCOUNTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
