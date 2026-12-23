/** What a market can choose about this widget. */
export interface RefundStatusOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const REFUND_STATUS_DEFAULTS: RefundStatusOptions = {
  title: 'Your refund',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readRefundStatusOptions(
  options: Partial<RefundStatusOptions> = {},
): RefundStatusOptions {
  return { ...REFUND_STATUS_DEFAULTS, ...options };
}
