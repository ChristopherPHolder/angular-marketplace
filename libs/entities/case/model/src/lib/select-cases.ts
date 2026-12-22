import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Case } from './case';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_CASE_SORT = '-updatedAt';

/** The words one is found by. */
export function caseWords(supportCase: Case): string {
  return [
    supportCase.number,
    supportCase.subject,
    supportCase.text,
    supportCase.openedByName,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectCases(
  cases: readonly Case[],
  {
    text = '',
    sort = STANDARD_CASE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Case> {
  const { items, total } = searchWithin(
    cases,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: caseWords,
      values: (supportCase) => ({ ...supportCase }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
