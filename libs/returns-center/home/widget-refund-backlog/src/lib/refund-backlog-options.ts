/** What a market can choose about this widget. */
export interface RefundBacklogOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REFUND_BACKLOG_DEFAULTS: RefundBacklogOptions = {
  title: 'Refund backlog',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRefundBacklogOptions(
  options: Partial<RefundBacklogOptions> = {},
): RefundBacklogOptions {
  const chosen = { ...REFUND_BACKLOG_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
