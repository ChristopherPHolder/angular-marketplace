import { KindViews } from '@marketplace/core/kinds/util';
import { Offer, OFFER_KIND } from '@marketplace/entities/offer/model';
import { OfferHighlight } from './offer-highlight/offer-highlight';

/** What only offers have, for the views and pages that all kinds share. */
export const OFFER_VIEWS: KindViews<Offer> = {
  kind: OFFER_KIND,
  highlight: OfferHighlight,
};
