/** What a market can choose about this widget. */
export interface HelpfulSynonymsOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const HELPFUL_SYNONYMS_DEFAULTS: HelpfulSynonymsOptions = {
  title: 'Most helpful synonyms',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readHelpfulSynonymsOptions(
  options: Partial<HelpfulSynonymsOptions> = {},
): HelpfulSynonymsOptions {
  return { ...HELPFUL_SYNONYMS_DEFAULTS, ...options };
}
