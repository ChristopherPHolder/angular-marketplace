import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { OfferRepository } from '@marketplace/entities/offer/data-access';
import {
  Offer,
  OfferDraft,
  OFFER_KIND,
} from '@marketplace/entities/offer/model';
import { offerMother } from './offer.mother';

/** Keeps offers in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class OfferRepositoryFake extends KindRepositoryFake<Offer, OfferDraft> {
  readonly kind = OFFER_KIND;
  protected readonly mother = offerMother;
}

export function provideOfferRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    OfferRepositoryFake,
    { provide: OfferRepository, useExisting: OfferRepositoryFake },
  ]);
}
