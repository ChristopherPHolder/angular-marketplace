/** What a market can choose about this widget. */
export interface RedemptionsTodayOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const REDEMPTIONS_TODAY_DEFAULTS: RedemptionsTodayOptions = {
  title: 'Redeemed the most',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRedemptionsTodayOptions(
  options: Partial<RedemptionsTodayOptions> = {},
): RedemptionsTodayOptions {
  return { ...REDEMPTIONS_TODAY_DEFAULTS, ...options };
}
