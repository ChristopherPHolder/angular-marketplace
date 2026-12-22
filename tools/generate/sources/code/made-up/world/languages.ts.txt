/** What the made-up people write in. */
export type Language = 'en' | 'de' | 'es';
export type InEveryLanguage<T> = Readonly<Record<Language, T>>;

/**
 * The one a market is in, or English where nobody here speaks it.
 *
 * @param language as a market has it, such as `de-AT`
 */
export function languageOf(language: string): Language {
  const [spoken] = language.toLowerCase().split('-');
  return spoken === 'de' || spoken === 'es' ? spoken : 'en';
}
