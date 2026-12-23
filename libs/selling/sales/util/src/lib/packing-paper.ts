import type { PackingSlipDocument } from '@marketplace/core/documents/util';
import type { Order } from '@marketplace/entities/order/model';

/** The paper that goes into the parcel. No prices: it may be a present. */
export function packingPaper(order: Order): PackingSlipDocument {
  return {
    number: order.number,
    date: order.placedAt.slice(0, 10),
    seller: { name: order.sellerName, address: [] },
    customer: { name: order.buyerName, address: [order.addressName] },
    items: order.lines.map(({ listingName, quantity }) => ({
      label: listingName,
      quantity,
    })),
  };
}
