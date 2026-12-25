import type { Question } from './question';

/** Answered ones first, then what helped most people. */
export function mostUsefulQuestions(
  questions: readonly Question[],
  limit = 3,
): readonly Question[] {
  return questions
    .filter(({ status }) => status !== 'hidden')
    .sort(
      (one, other) =>
        Number(Boolean(other.answer)) - Number(Boolean(one.answer)) ||
        other.helpful - one.helpful,
    )
    .slice(0, limit);
}
