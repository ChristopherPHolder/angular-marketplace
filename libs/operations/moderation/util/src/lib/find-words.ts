import type { WatchedWord } from './house-rules';

/** A part of a text, from the first character to the one after the last. */
export interface Span {
  readonly start: number;
  readonly end: number;
}

/** What people write instead of a letter, so that nobody finds the word. */
const WRITTEN_AS: Readonly<Record<string, string>> = {
  a: 'a4@àáâä',
  b: 'b8',
  e: 'e3€èéêë',
  i: 'i1!|ìíîï',
  o: 'o0òóôö',
  s: 's5$',
  t: 't7',
  u: 'uùúûü',
};
/** Shorter words are found by accident when their letters may be apart. */
const LONG_ENOUGH = 6;

/** Every place where the word stands, also as `R 3 P L I C A`. */
export function findWord(text: string, { word }: WatchedWord): readonly Span[] {
  return spansOf(text, patternOf(word));
}

function patternOf(word: string): RegExp {
  const letters = [...word.toLowerCase().trim().replace(/\s+/g, ' ')];
  const gap = letters.length >= LONG_ENOUGH ? '[\\s._*-]?' : '';
  const written = letters
    .map((letter) =>
      letter === ' '
        ? '[\\s._*-]+'
        : `[${escape(WRITTEN_AS[letter] ?? letter)}]+`,
    )
    .join(gap);
  // With a few letters more it is the same word: `replicas`.
  return new RegExp(
    `(?<![\\p{L}\\p{N}])${written}\\p{L}{0,2}(?![\\p{L}\\p{N}])`,
    'giu',
  );
}

const escape = (letters: string) => letters.replace(/[\\\]^-]/g, '\\$&');

const EMAIL =
  /[\w.+-]+\s?(?:@|\(at\)|\[at\])\s?[\w-]+(?:\.|\s?(?:\(dot\)|\[dot\])\s?)[a-z]{2,}/giu;
const LINK =
  /\b(?:https?:\/\/|www\.)\S+|\b[\w-]+\.(?:com|net|org|shop|store|info|me|io|eu|de|es)\b(?:\/\S*)?/giu;
/** Starts like one, so sizes and years are left alone. */
const PHONE = /(?:\+\d|\(0|(?<![\d.,])0(?![.,]))[\d\s()/-]{6,18}\d/gu;

/** Phone numbers, e-mail addresses and links. */
export function findContacts(text: string): readonly Span[] {
  const phones = spansOf(text, PHONE).filter(({ start, end }) => {
    const { length } = text.slice(start, end).replace(/\D/g, '');
    return length >= 8 && length <= 15;
  });
  const emails = spansOf(text, EMAIL);
  const links = spansOf(text, LINK).filter(
    (link) =>
      !emails.some(({ start, end }) => link.start < end && link.end > start),
  );
  return [...emails, ...links, ...phones].toSorted((a, b) => a.start - b.start);
}

function spansOf(text: string, pattern: RegExp): readonly Span[] {
  return [...text.matchAll(pattern)].map(({ index, 0: found }) => ({
    start: index,
    end: index + found.length,
  }));
}
