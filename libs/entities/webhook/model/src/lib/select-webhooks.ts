import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Webhook } from './webhook';

/** From the start, unless asked otherwise. */
export const STANDARD_WEBHOOK_SORT = 'name';

/** The words one is found by. */
export function webhookWords(webhook: Webhook): string {
  return [webhook.name, webhook.address, ...webhook.topics]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectWebhooks(
  webhooks: readonly Webhook[],
  {
    text = '',
    sort = STANDARD_WEBHOOK_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Webhook> {
  const { items, total } = searchWithin(
    webhooks,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: webhookWords, values: (webhook) => ({ ...webhook }), pageSize },
  );
  return { items, total, page, pageSize };
}
