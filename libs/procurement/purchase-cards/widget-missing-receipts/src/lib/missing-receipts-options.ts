/** What a market can choose about this widget. */
export interface MissingReceiptsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_RECEIPTS_DEFAULTS: MissingReceiptsOptions = {
  title: 'Missing receipts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingReceiptsOptions(
  options: Partial<MissingReceiptsOptions> = {},
): MissingReceiptsOptions {
  const chosen = { ...MISSING_RECEIPTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
