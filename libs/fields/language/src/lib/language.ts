import { textIn } from '@marketplace/fields/shared';

/** What the settings and the filter offer when the market chose nothing. */
export const COMMON_LANGUAGES: readonly string[] =
  'en de fr es it pt nl pl cs hu ro sv da no fi el tr uk ru ar he hi zh ja ko'.split(
    ' ',
  );

/** One or more codes such as `de` or `pt-BR`. */
export function readLanguage(value: unknown): readonly string[] | undefined {
  const codes = (Array.isArray(value) ? value : [value]).flatMap((one) => {
    const code = textIn(one)?.replace('_', '-');
    return code && /^[a-z]{2,3}(-[a-z\d]{2,8})*$/i.test(code)
      ? Intl.getCanonicalLocales(code)
      : [];
  });
  return codes.length ? [...new Set(codes)] : undefined;
}

export function languageOptions(
  language: string,
  codes: readonly string[] = COMMON_LANGUAGES,
): { value: string; label: string }[] {
  const names = new Intl.DisplayNames(language, { type: 'language' });
  return codes
    .map((code) => ({ value: code, label: names.of(code) ?? code }))
    .sort((one, other) => one.label.localeCompare(other.label, language));
}

export function writeLanguage(code: string, language: string): string {
  return new Intl.DisplayNames(language, { type: 'language' }).of(code) ?? code;
}
