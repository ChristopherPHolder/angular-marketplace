import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Client } from './client';

/** From the start, unless asked otherwise. */
export const STANDARD_CLIENT_SORT = 'name';

/** The words one is found by. */
export function clientWords(client: Client): string {
  return [client.name, client.contactName, client.contactEmail, client.country]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectClients(
  clients: readonly Client[],
  {
    text = '',
    sort = STANDARD_CLIENT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Client> {
  const { items, total } = searchWithin(
    clients,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: clientWords, values: (client) => ({ ...client }), pageSize },
  );
  return { items, total, page, pageSize };
}
