import { defineInteraction } from '@marketplace/core/interactions/util';

export const searching = defineInteraction({
  name: 'searching',
  choices: ['as-you-type', 'on-enter', 'full-screen'],
  standard: 'as-you-type',
});

export type SearchingChoice = (typeof searching.choices)[number];

/** Milliseconds without a key before we search. */
export const TYPING_PAUSE = 250;

/**
 * What to search for while somebody types. `undefined` means not yet: a single
 * letter finds everything. In Chinese or Japanese one character is a word.
 */
export function searchFor(text: string): string | undefined {
  const search = text.trim().replace(/\s+/g, ' ');
  const isWord = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
  return search.length === 1 && !isWord.test(search) ? undefined : search;
}
