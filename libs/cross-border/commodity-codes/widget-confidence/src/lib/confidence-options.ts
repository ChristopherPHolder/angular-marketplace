/** What a market can choose about this widget. */
export interface ConfidenceOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONFIDENCE_DEFAULTS: ConfidenceOptions = {
  title: 'Confidence of codes',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readConfidenceOptions(
  options: Partial<ConfidenceOptions> = {},
): ConfidenceOptions {
  return { ...CONFIDENCE_DEFAULTS, ...options };
}
