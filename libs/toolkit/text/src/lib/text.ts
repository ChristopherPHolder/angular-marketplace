/** Splits into what people see as one character: 👩‍🍳 is five in JavaScript. */
export function charactersOf(text: string): string[] {
  return Array.from(
    new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text),
    ({ segment }) => segment,
  );
}

/** Cuts between words where possible. The result is never longer than `length`. */
export function shorten(text: string, length: number): string {
  const characters = charactersOf(text.trim());
  if (characters.length <= length) return characters.join('');
  const kept = characters.slice(0, Math.max(0, length - 1)).join('');
  const endsWithWord = /\s/.test(characters[length - 1] ?? '');
  const lastSpace = kept.search(/\s\S*$/);
  // A word that takes up more than half of the space is cut anyway.
  const whole =
    endsWithWord || lastSpace < kept.length / 2
      ? kept
      : kept.slice(0, lastSpace);
  return `${whole.replace(/[\s,;:.–-]+$/, '')}…`;
}

/** For addresses: "Schöne Stühle, 2 Stück" becomes `schoene-stuehle-2-stueck` in German. */
export function slugify(text: string, language = 'en'): string {
  const spelled = language.startsWith('de')
    ? text.replace(/[äöü]/gi, (umlaut) => `${umlaut}e`)
    : text;
  return withoutAccents(spelled)
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, '-')
    .replace(/^-|-$/g, '');
}

/** One that nothing has yet: `shoe-size-2`. */
export function freeSlug(text: string, taken: readonly string[]): string {
  const slug = slugify(text) || 'other';
  if (!taken.includes(slug)) return slug;
  let next = 2;
  while (taken.includes(`${slug}-${next}`)) next++;
  return `${slug}-${next}`;
}

/** The first and last word's first character, to show when there is no picture. */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const chosen = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return chosen
    .map((word) => charactersOf(word)[0].toLocaleUpperCase())
    .join('');
}

/** Hides all but the end, such as `•••• 4242` for a card or an account. */
export function maskAllButLast(text: string, visible = 4): string {
  const characters = charactersOf(text.replace(/\s/g, ''));
  if (characters.length <= visible) return '•'.repeat(characters.length);
  return `•••• ${characters.slice(-visible).join('')}`;
}

/** "red, blue and green" in the right words and order for a language. */
export function joinWords(
  words: readonly string[],
  language = 'en',
  type: 'conjunction' | 'disjunction' = 'conjunction',
): string {
  return new Intl.ListFormat(language, { type }).format(words);
}

/** Turns é into e, and spells out letters that aren't a base with an accent. */
export function withoutAccents(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[ßæœøłđ]/gi, (letter) => {
      const plain = PLAIN_LETTERS[letter.toLowerCase()];
      return letter === letter.toLowerCase() ? plain : plain.toUpperCase();
    });
}

const PLAIN_LETTERS: Readonly<Record<string, string>> = {
  ß: 'ss',
  æ: 'ae',
  œ: 'oe',
  ø: 'o',
  ł: 'l',
  đ: 'd',
};
