/** What a market can choose about this widget. */
export interface PromiseHitRateOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PROMISE_HIT_RATE_DEFAULTS: PromiseHitRateOptions = {
  title: 'Promises kept',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPromiseHitRateOptions(
  options: Partial<PromiseHitRateOptions> = {},
): PromiseHitRateOptions {
  return { ...PROMISE_HIT_RATE_DEFAULTS, ...options };
}
