import type { Question } from '@marketplace/entities/question/model';

/** Shorter words say little: can, the, you. */
const SHORTEST = 4;
/** Enough to find “shipping” while somebody writes “shipped”. */
const STEM = 5;

/**
 * What was asked with the same words, closest first. A word that few questions
 * share counts more than one that is in nearly all of them.
 * @returns nothing as long as they haven’t written a word that says something
 */
export function questionsLike<T extends Pick<Question, 'text' | 'answer'>>(
  questions: readonly T[],
  written: string,
): readonly T[] | undefined {
  const stems = new Set(
    wordsOf(written)
      .filter((word) => word.length >= SHORTEST)
      .map((word) => word.slice(0, STEM)),
  );
  if (!stems.size) return undefined;

  const found = questions.map((question) => {
    const words = wordsOf(`${question.text} ${question.answer ?? ''}`);
    return {
      question,
      shared: [...stems].filter((stem) =>
        words.some((word) => word.startsWith(stem)),
      ),
    };
  });
  const worthOf = (stem: string) =>
    1 / found.filter(({ shared }) => shared.includes(stem)).length;
  const closeness = (shared: readonly string[]) =>
    shared.reduce((sum, stem) => sum + worthOf(stem), 0);
  return found
    .filter(({ shared }) => shared.length > 0)
    .sort((one, other) => closeness(other.shared) - closeness(one.shared))
    .map(({ question }) => question);
}

const wordsOf = (text: string): readonly string[] =>
  text.toLowerCase().match(/[\p{L}\d]+/gu) ?? [];
