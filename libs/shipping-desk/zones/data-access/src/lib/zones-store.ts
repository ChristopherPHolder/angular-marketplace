import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  DeliveryArea,
  DeliveryAreaDraft,
} from '@marketplace/entities/delivery-area/model';
import {
  DeliveryAreaLoader,
  DeliveryAreaRepository,
} from '@marketplace/entities/delivery-area/data-access';
import { RateCardLoader } from '@marketplace/entities/rate-card/data-access';

/** Areas with their own prices and days. */
@Service()
export class ZonesStore extends KindStore<DeliveryArea, DeliveryAreaDraft> {
  protected readonly domain = 'shipping-desk/zones';
  protected readonly loader = inject(DeliveryAreaLoader);
  protected readonly repository = inject(DeliveryAreaRepository);
  protected override readonly moves = ['active', 'paused'] as const;
  readonly rateCards = moreOf(RateCardLoader);
  readonly rateCard = oneOf(RateCardLoader);
}
