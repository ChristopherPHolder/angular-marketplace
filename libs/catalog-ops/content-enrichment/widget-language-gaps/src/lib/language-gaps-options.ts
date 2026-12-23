/** What a market can choose about this widget. */
export interface LanguageGapsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LANGUAGE_GAPS_DEFAULTS: LanguageGapsOptions = {
  title: 'Open work by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLanguageGapsOptions(
  options: Partial<LanguageGapsOptions> = {},
): LanguageGapsOptions {
  const chosen = { ...LANGUAGE_GAPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
