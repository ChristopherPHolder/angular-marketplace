/** What a market can choose about this widget. */
export interface TrialConversionOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TRIAL_CONVERSION_DEFAULTS: TrialConversionOptions = {
  title: 'Plans on offer',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readTrialConversionOptions(
  options: Partial<TrialConversionOptions> = {},
): TrialConversionOptions {
  return { ...TRIAL_CONVERSION_DEFAULTS, ...options };
}
