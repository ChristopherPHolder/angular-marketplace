import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Offer,
  OFFER_KIND,
  OfferDraft,
} from '@marketplace/entities/offer/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { OfferRecord, makeOffers } from './make-offers';

/** Offers that live in memory. What people change stays until the server stops. */
export function createDemoOfferSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Offer, OfferDraft> {
  const demo = connection.market(market);

  const settle = (item: OfferRecord): Offer => ({
    ...item,
    listingName: demo.nameOf('listing', item.listingId),
    buyerName: demo.nameOf('user', item.buyerId),
    sellerName: demo.nameOf('seller', item.sellerId),
  });
  const table = demo.tableOf(OFFER_KIND, makeOffers, settle);

  return demoSource<Offer, OfferDraft, OfferRecord>({
    kind: OFFER_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'open',
      askingPrice: demo.listing(draft.listingId)?.price ?? draft.amount,
      madeAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
