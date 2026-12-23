/** What a market can choose about this widget. */
export interface UnconfirmedReceiptsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNCONFIRMED_RECEIPTS_DEFAULTS: UnconfirmedReceiptsOptions = {
  title: 'Receipts to confirm',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnconfirmedReceiptsOptions(
  options: Partial<UnconfirmedReceiptsOptions> = {},
): UnconfirmedReceiptsOptions {
  const chosen = { ...UNCONFIRMED_RECEIPTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
