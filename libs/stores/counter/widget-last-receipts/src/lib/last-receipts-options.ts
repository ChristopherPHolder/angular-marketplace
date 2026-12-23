/** What a market can choose about this widget. */
export interface LastReceiptsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LAST_RECEIPTS_DEFAULTS: LastReceiptsOptions = {
  title: 'Last receipts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLastReceiptsOptions(
  options: Partial<LastReceiptsOptions> = {},
): LastReceiptsOptions {
  const chosen = { ...LAST_RECEIPTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
