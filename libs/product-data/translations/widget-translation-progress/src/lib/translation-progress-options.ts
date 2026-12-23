/** What a market can choose about this widget. */
export interface TranslationProgressOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TRANSLATION_PROGRESS_DEFAULTS: TranslationProgressOptions = {
  title: 'Ready for translation',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readTranslationProgressOptions(
  options: Partial<TranslationProgressOptions> = {},
): TranslationProgressOptions {
  return { ...TRANSLATION_PROGRESS_DEFAULTS, ...options };
}
