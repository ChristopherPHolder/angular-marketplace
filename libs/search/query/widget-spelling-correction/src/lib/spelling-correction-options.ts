/** What a market can choose about this widget. */
export interface SpellingCorrectionOptions {
  readonly question: string;
}

export const SPELLING_CORRECTION_DEFAULTS: SpellingCorrectionOptions = {
  question: 'Did you mean',
};

/** Fills the gaps. */
export function readSpellingCorrectionOptions(
  options: Partial<SpellingCorrectionOptions> = {},
): SpellingCorrectionOptions {
  return { ...SPELLING_CORRECTION_DEFAULTS, ...options };
}
