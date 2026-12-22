import type { Language } from './languages';

/** The same thing in every language we make things up in. */
export type Said = readonly [english: string, german: string, spanish: string];

const PLACE: Readonly<Record<Language, 0 | 1 | 2>> = { en: 0, de: 1, es: 2 };

/** In one language, with words where their names are: `{city}`. */
export function say(
  said: Said,
  language: Language,
  values: Readonly<Record<string, string>> = {},
): string {
  return said[PLACE[language]].replace(
    /\{(\w+)\}/g,
    (all, name) => values[name] ?? all,
  );
}
