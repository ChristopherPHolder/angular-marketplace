import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CarrierLoader } from '@marketplace/entities/carrier/data-access';
import { Carrier } from '@marketplace/entities/carrier/model';
import { RateCardLoader } from '@marketplace/entities/rate-card/data-access';
import { RateCard } from '@marketplace/entities/rate-card/model';

/** Finds what the rate cards of a page show. */
@Service()
export class RateCardsStore {
  private readonly rateCardsLoader = inject(RateCardLoader);
  private readonly carriersLoader = inject(CarrierLoader);

  rateCards(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<RateCard> | undefined> {
    return this.rateCardsLoader.list(request);
  }

  rateCard(id: () => string | undefined): ResourceRef<RateCard | undefined> {
    return this.rateCardsLoader.one(id);
  }

  carriers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Carrier> | undefined> {
    return this.carriersLoader.list(request);
  }

  carrier(id: () => string | undefined): ResourceRef<Carrier | undefined> {
    return this.carriersLoader.one(id);
  }
}
