import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Offer } from '@marketplace/entities/offer/model';
import { OfferRepository } from './offer-repository';

/** Loads offers for a page, and follows what is asked for. */
@Service()
export class OfferLoader extends KindLoader<Offer> {
  protected readonly repository = inject(OfferRepository);
}
