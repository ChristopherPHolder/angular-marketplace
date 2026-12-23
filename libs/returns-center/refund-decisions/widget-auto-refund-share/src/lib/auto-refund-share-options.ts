/** What a market can choose about this widget. */
export interface AutoRefundShareOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const AUTO_REFUND_SHARE_DEFAULTS: AutoRefundShareOptions = {
  title: 'Refunded payments',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readAutoRefundShareOptions(
  options: Partial<AutoRefundShareOptions> = {},
): AutoRefundShareOptions {
  return { ...AUTO_REFUND_SHARE_DEFAULTS, ...options };
}
