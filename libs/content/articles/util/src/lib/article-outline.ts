import {
  ContentBlock,
  countWords,
  wordsOfBlocks,
} from '@marketplace/core/editor/util';
import { ArticleWords } from '@marketplace/entities/article/model';

/** A heading, and where it is. */
export interface OutlineEntry {
  readonly block: string;
  readonly title: string;
  readonly level: 2 | 3;
}

/** The headings of a text, such as to jump to one. */
export const outlineOf = (
  body: readonly ContentBlock[],
): readonly OutlineEntry[] =>
  body.flatMap((block) =>
    block.kind === 'heading'
      ? [{ block: block.id, title: block.title, level: block.level }]
      : [],
  );

/** So many words somebody reads in a minute, on a screen. */
const WORDS_A_MINUTE = 220;

export interface ArticleLength {
  readonly words: number;
  /** Never less than one. */
  readonly minutes: number;
}

export function lengthOf({
  summary,
  body,
}: Pick<ArticleWords, 'summary' | 'body'>): ArticleLength {
  const words = countWords(`${summary}\n${wordsOfBlocks(body)}`);
  return { words, minutes: Math.max(1, Math.round(words / WORDS_A_MINUTE)) };
}
