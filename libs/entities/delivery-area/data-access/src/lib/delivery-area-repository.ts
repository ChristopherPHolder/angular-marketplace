import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  DeliveryArea,
  DeliveryAreaDraft,
  DELIVERY_AREA_KIND,
} from '@marketplace/entities/delivery-area/model';

/** The delivery areas of the current market, from our own backend. */
@Service()
export class DeliveryAreaRepository extends KindRepository<
  DeliveryArea,
  DeliveryAreaDraft
> {
  readonly kind = DELIVERY_AREA_KIND;
}
