import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Shipment } from './shipment';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_SHIPMENT_SORT = '-sentAt';

/** The words one is found by. */
export function shipmentWords(shipment: Shipment): string {
  return [
    shipment.trackingNumber,
    shipment.carrier,
    shipment.orderName,
    ...shipment.events.map((one) => one.place),
    ...shipment.events.map((one) => one.text),
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectShipments(
  shipments: readonly Shipment[],
  {
    text = '',
    sort = STANDARD_SHIPMENT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Shipment> {
  const { items, total } = searchWithin(
    shipments,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: shipmentWords, values: (shipment) => ({ ...shipment }), pageSize },
  );
  return { items, total, page, pageSize };
}
