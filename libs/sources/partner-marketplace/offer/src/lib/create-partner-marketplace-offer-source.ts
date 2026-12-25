import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Offer,
  OFFER_KIND,
  OfferDraft,
} from '@marketplace/entities/offer/model';
import {
  PartnerMarketplaceConnection,
  toOwnId,
} from '@marketplace/sources/partner-marketplace/connection';
import { fromOffer, toOffer } from './to-offer';

/** Offers from the partner marketplace. */
export function createPartnerMarketplaceOfferSource(
  market: MarketConfiguration,
  connection: PartnerMarketplaceConnection,
): DataSource<Offer, OfferDraft> {
  return providerSource({
    kind: OFFER_KIND,
    account: connection.account(market),
    resource: 'bids',
    toOwnId,
    toOurs: toOffer,
    toTheirs: fromOffer,
    cannot: ['remove'],
  });
}
