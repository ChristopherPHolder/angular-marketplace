import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { DeliveryArea } from '@marketplace/entities/delivery-area/model';
import { DeliveryAreaRepository } from './delivery-area-repository';

/** Loads delivery areas for a page, and follows what is asked for. */
@Service()
export class DeliveryAreaLoader extends KindLoader<DeliveryArea> {
  protected readonly repository = inject(DeliveryAreaRepository);
}
