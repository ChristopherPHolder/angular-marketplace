/** What a market can choose about this widget. */
export interface LossRateOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOSS_RATE_DEFAULTS: LossRateOptions = {
  title: 'Reports closed',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readLossRateOptions(
  options: Partial<LossRateOptions> = {},
): LossRateOptions {
  return { ...LOSS_RATE_DEFAULTS, ...options };
}
