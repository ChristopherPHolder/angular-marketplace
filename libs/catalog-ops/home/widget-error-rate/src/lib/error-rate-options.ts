/** What a market can choose about this widget. */
export interface ErrorRateOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ERROR_RATE_DEFAULTS: ErrorRateOptions = {
  title: 'Items without errors',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readErrorRateOptions(
  options: Partial<ErrorRateOptions> = {},
): ErrorRateOptions {
  return { ...ERROR_RATE_DEFAULTS, ...options };
}
