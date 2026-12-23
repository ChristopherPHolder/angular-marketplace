/** What a market can choose about this widget. */
export interface LimitsHitOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LIMITS_HIT_DEFAULTS: LimitsHitOptions = {
  title: 'Limits hit most',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readLimitsHitOptions(
  options: Partial<LimitsHitOptions> = {},
): LimitsHitOptions {
  return { ...LIMITS_HIT_DEFAULTS, ...options };
}
