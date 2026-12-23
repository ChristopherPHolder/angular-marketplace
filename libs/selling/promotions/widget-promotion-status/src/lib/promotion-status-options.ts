/** What a market can choose about this widget. */
export interface PromotionStatusOptions {
  readonly title: string;
  /** Whether it says which one comes after. */
  readonly showsNext: boolean;
  readonly whenEmpty: 'hide' | 'say';
}

export const PROMOTION_STATUS_DEFAULTS: PromotionStatusOptions = {
  title: 'Your promotion',
  showsNext: true,
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPromotionStatusOptions(
  options: Partial<PromotionStatusOptions> = {},
): PromotionStatusOptions {
  return { ...PROMOTION_STATUS_DEFAULTS, ...options };
}
