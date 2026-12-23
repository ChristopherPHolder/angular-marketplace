import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { DeliveryArea } from './delivery-area';

/** From the start, unless asked otherwise. */
export const STANDARD_DELIVERY_AREA_SORT = 'name';

/** The words one is found by. */
export function deliveryAreaWords(deliveryArea: DeliveryArea): string {
  return [deliveryArea.name, ...deliveryArea.postalCodes]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectDeliveryAreas(
  deliveryAreas: readonly DeliveryArea[],
  {
    text = '',
    sort = STANDARD_DELIVERY_AREA_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<DeliveryArea> {
  const { items, total } = searchWithin(
    deliveryAreas,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: deliveryAreaWords,
      values: (deliveryArea) => ({ ...deliveryArea }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
