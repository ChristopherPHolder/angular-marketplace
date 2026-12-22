import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Question } from './question';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_QUESTION_SORT = '-askedAt';

/** The words one is found by. */
export function questionWords(question: Question): string {
  return [
    question.text,
    question.answer,
    question.askedByName,
    question.listingName,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectQuestions(
  questions: readonly Question[],
  {
    text = '',
    sort = STANDARD_QUESTION_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Question> {
  const { items, total } = searchWithin(
    questions,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: questionWords, values: (question) => ({ ...question }), pageSize },
  );
  return { items, total, page, pageSize };
}
