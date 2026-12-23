import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { ApiRequest } from './api-request';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_API_REQUEST_SORT = '-at';

/** The words one is found by. */
export function apiRequestWords(apiRequest: ApiRequest): string {
  return [apiRequest.path, apiRequest.keyName, apiRequest.problem]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectApiRequests(
  apiRequests: readonly ApiRequest[],
  {
    text = '',
    sort = STANDARD_API_REQUEST_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<ApiRequest> {
  const { items, total } = searchWithin(
    apiRequests,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: apiRequestWords,
      values: (apiRequest) => ({ ...apiRequest }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
