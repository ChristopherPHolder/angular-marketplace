/** What a market can choose about this widget. */
export interface MissingLanguagesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_LANGUAGES_DEFAULTS: MissingLanguagesOptions = {
  title: 'Waiting for translation',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingLanguagesOptions(
  options: Partial<MissingLanguagesOptions> = {},
): MissingLanguagesOptions {
  const chosen = { ...MISSING_LANGUAGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
