import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { FormAnswer } from './form-answer';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_FORM_ANSWER_SORT = '-sentAt';

/** The words one is found by. */
export function formAnswerWords(formAnswer: FormAnswer): string {
  return [formAnswer.formName, formAnswer.from, formAnswer.note]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectFormAnswers(
  formAnswers: readonly FormAnswer[],
  {
    text = '',
    sort = STANDARD_FORM_ANSWER_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<FormAnswer> {
  const { items, total } = searchWithin(
    formAnswers,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: formAnswerWords,
      values: (formAnswer) => ({ ...formAnswer }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
