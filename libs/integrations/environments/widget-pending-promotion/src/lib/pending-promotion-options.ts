/** What a market can choose about this widget. */
export interface PendingPromotionOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PENDING_PROMOTION_DEFAULTS: PendingPromotionOptions = {
  title: 'Waiting to go live',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPendingPromotionOptions(
  options: Partial<PendingPromotionOptions> = {},
): PendingPromotionOptions {
  const chosen = { ...PENDING_PROMOTION_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
