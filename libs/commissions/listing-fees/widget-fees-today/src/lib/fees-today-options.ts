/** What a market can choose about this widget. */
export interface FeesTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FEES_TODAY_DEFAULTS: FeesTodayOptions = {
  title: 'Fees by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFeesTodayOptions(
  options: Partial<FeesTodayOptions> = {},
): FeesTodayOptions {
  const chosen = { ...FEES_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
