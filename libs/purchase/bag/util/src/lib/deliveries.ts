import {
  DeliveryCosts,
  DeliveryWish,
  Listing,
  SentLine,
  deliveryCosts,
  isSentTo,
} from '@marketplace/entities/listing/model';
import { groupBy } from '@marketplace/toolkit/collections';

export interface Delivery extends DeliveryCosts {
  readonly sellerId: string;
  readonly sellerName: string;
}

/** Every seller sends a parcel of their own. What can't get there costs nothing. */
export function deliveriesOf(
  lines: readonly (SentLine & { readonly listing: Listing })[],
  wish: DeliveryWish,
): readonly Delivery[] {
  const sent = lines.filter(({ listing }) => isSentTo(listing, wish));
  return [...groupBy(sent, ({ listing }) => listing.sellerId)].flatMap(
    ([sellerId, own]) => {
      const costs = deliveryCosts(own, wish);
      const { sellerName } = own[0].listing;
      return costs ? [{ sellerId, sellerName, ...costs }] : [];
    },
  );
}
