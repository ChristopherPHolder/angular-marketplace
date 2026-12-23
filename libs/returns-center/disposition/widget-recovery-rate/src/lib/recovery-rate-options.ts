/** What a market can choose about this widget. */
export interface RecoveryRateOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECOVERY_RATE_DEFAULTS: RecoveryRateOptions = {
  title: 'Back on sale',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRecoveryRateOptions(
  options: Partial<RecoveryRateOptions> = {},
): RecoveryRateOptions {
  return { ...RECOVERY_RATE_DEFAULTS, ...options };
}
