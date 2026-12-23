/** What a market can choose about this widget. */
export interface LossRatioOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOSS_RATIO_DEFAULTS: LossRatioOptions = {
  title: 'Cover against premium',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLossRatioOptions(
  options: Partial<LossRatioOptions> = {},
): LossRatioOptions {
  const chosen = { ...LOSS_RATIO_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
