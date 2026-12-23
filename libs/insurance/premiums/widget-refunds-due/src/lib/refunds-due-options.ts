/** What a market can choose about this widget. */
export interface RefundsDueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REFUNDS_DUE_DEFAULTS: RefundsDueOptions = {
  title: 'Refunds due',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRefundsDueOptions(
  options: Partial<RefundsDueOptions> = {},
): RefundsDueOptions {
  const chosen = { ...REFUNDS_DUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
