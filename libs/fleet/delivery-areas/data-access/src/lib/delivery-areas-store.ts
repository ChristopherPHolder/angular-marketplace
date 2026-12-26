import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  DeliveryArea,
  DeliveryAreaDraft,
} from '@marketplace/entities/delivery-area/model';
import {
  DeliveryAreaLoader,
  DeliveryAreaRepository,
} from '@marketplace/entities/delivery-area/data-access';

/** Where you deliver yourself. */
@Service()
export class DeliveryAreasStore extends KindStore<
  DeliveryArea,
  DeliveryAreaDraft
> {
  protected readonly domain = 'fleet/delivery-areas';
  protected readonly loader = inject(DeliveryAreaLoader);
  protected readonly repository = inject(DeliveryAreaRepository);
  protected override readonly moves = ['paused', 'active'] as const;
}
