import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { OfferSource } from '@marketplace/entities/offer/contract';
import {
  Offer,
  OfferDraft,
  canOfferBecome,
  offerTitle,
  selectOffers,
} from '@marketplace/entities/offer/model';

import { OfferRecord, makeOffers } from './make-offers';

/** Offers that live in memory. What people change stays until the server stops. */
export function createDemoOfferSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): OfferSource {
  const demo = connection.market(market);

  const settle = (item: OfferRecord): Offer => ({
    ...item,
    listingName: demo.nameOf('listing', item.listingId),
    buyerName: demo.nameOf('user', item.buyerId),
    sellerName: demo.nameOf('seller', item.sellerId),
  });
  const table = demo.table<Offer>('offer', offerTitle, (start, chance) =>
    makeOffers(start, chance).map(settle),
  );

  return demoSource<Offer, OfferDraft, OfferRecord>({
    label: 'offer',
    table,
    select: selectOffers,
    begin: (draft, id) => ({
      status: 'open',
      askingPrice: demo.listing(draft.listingId)?.price ?? draft.amount,
      madeAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canOfferBecome,
  });
}
