import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { WebhookDelivery } from './webhook-delivery';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_WEBHOOK_DELIVERY_SORT = '-createdAt';

/** The words one is found by. */
export function webhookDeliveryWords(webhookDelivery: WebhookDelivery): string {
  return [webhookDelivery.topic, webhookDelivery.webhookName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectWebhookDeliveries(
  webhookDeliveries: readonly WebhookDelivery[],
  {
    text = '',
    sort = STANDARD_WEBHOOK_DELIVERY_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<WebhookDelivery> {
  const { items, total } = searchWithin(
    webhookDeliveries,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: webhookDeliveryWords,
      values: (webhookDelivery) => ({ ...webhookDelivery }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
