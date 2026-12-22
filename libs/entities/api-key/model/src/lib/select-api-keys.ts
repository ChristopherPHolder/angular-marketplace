import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { ApiKey } from './api-key';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_API_KEY_SORT = '-createdAt';

/** The words one is found by. */
export function apiKeyWords(apiKey: ApiKey): string {
  return [apiKey.name, apiKey.hint, apiKey.ownerName].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectApiKeys(
  apiKeys: readonly ApiKey[],
  {
    text = '',
    sort = STANDARD_API_KEY_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<ApiKey> {
  const { items, total } = searchWithin(
    apiKeys,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: apiKeyWords, values: (apiKey) => ({ ...apiKey }), pageSize },
  );
  return { items, total, page, pageSize };
}
