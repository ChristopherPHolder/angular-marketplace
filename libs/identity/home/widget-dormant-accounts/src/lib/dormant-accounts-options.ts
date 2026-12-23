/** What a market can choose about this widget. */
export interface DormantAccountsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DORMANT_ACCOUNTS_DEFAULTS: DormantAccountsOptions = {
  title: 'Dormant accounts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDormantAccountsOptions(
  options: Partial<DormantAccountsOptions> = {},
): DormantAccountsOptions {
  const chosen = { ...DORMANT_ACCOUNTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
