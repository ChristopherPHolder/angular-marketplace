import { charactersOf, withoutAccents } from './text';

export interface TextPart {
  readonly text: string;
  readonly matches: boolean;
}

/** Ignores accents, capitals and the order of the words. */
export function matchesSearch(text: string, search: string): boolean {
  const simple = simplify(text);
  return simplify(search)
    .split(/\s+/)
    .every((word) => simple.includes(word));
}

/**
 * Cuts a text into parts that match a search and parts that don't, so a
 * template can mark them without ever inserting HTML.
 */
export function splitByMatch(text: string, search: string): TextPart[] {
  const words = simplify(search).split(/\s+/).filter(Boolean);
  const characters = charactersOf(text);

  // Simplifying can make a character longer (ß becomes ss), so remember for
  // each position in the simple text which character it came from.
  let simple = '';
  const origins: number[] = [];
  characters.forEach((character, index) => {
    for (const letter of simplify(character)) {
      simple += letter;
      origins.push(...Array<number>(letter.length).fill(index));
    }
  });

  const matched = new Set<number>();
  for (const word of words) {
    let start = simple.indexOf(word);
    while (start >= 0) {
      const end = start + word.length;
      origins.slice(start, end).forEach((index) => matched.add(index));
      start = simple.indexOf(word, end);
    }
  }

  const parts: { text: string; matches: boolean }[] = [];
  characters.forEach((character, index) => {
    const matches = matched.has(index);
    const last = parts.at(-1);
    if (last?.matches === matches) last.text += character;
    else parts.push({ text: character, matches });
  });
  return parts;
}

function simplify(text: string): string {
  return withoutAccents(text).toLowerCase();
}
