import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Offer,
  OfferDraft,
  OFFER_KIND,
} from '@marketplace/entities/offer/model';

/** The offers of the current market, from our own backend. */
@Service()
export class OfferRepository extends KindRepository<Offer, OfferDraft> {
  readonly kind = OFFER_KIND;
}
