/** What a market can choose about this widget. */
export interface ActivationRateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACTIVATION_RATE_DEFAULTS: ActivationRateOptions = {
  title: 'Subscribers by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readActivationRateOptions(
  options: Partial<ActivationRateOptions> = {},
): ActivationRateOptions {
  const chosen = { ...ACTIVATION_RATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
