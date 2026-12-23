import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { DeliveryAreaLoader } from '@marketplace/entities/delivery-area/data-access';
import { DeliveryArea } from '@marketplace/entities/delivery-area/model';
import { RateCardLoader } from '@marketplace/entities/rate-card/data-access';
import { RateCard } from '@marketplace/entities/rate-card/model';

/** Finds what the zones of a page show. */
@Service()
export class ZonesStore {
  private readonly deliveryAreasLoader = inject(DeliveryAreaLoader);
  private readonly rateCardsLoader = inject(RateCardLoader);

  deliveryAreas(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<DeliveryArea> | undefined> {
    return this.deliveryAreasLoader.list(request);
  }

  deliveryArea(
    id: () => string | undefined,
  ): ResourceRef<DeliveryArea | undefined> {
    return this.deliveryAreasLoader.one(id);
  }

  rateCards(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<RateCard> | undefined> {
    return this.rateCardsLoader.list(request);
  }

  rateCard(id: () => string | undefined): ResourceRef<RateCard | undefined> {
    return this.rateCardsLoader.one(id);
  }
}
