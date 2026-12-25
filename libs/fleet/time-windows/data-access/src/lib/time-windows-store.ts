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
import { DeliveryAreasStore } from '@marketplace/fleet/delivery-areas/data-access';

/** When buyers can ask for delivery. */
@Service()
export class TimeWindowsStore extends KindStore<
  DeliveryArea,
  DeliveryAreaDraft
> {
  protected readonly domain = 'fleet/time-windows';
  protected readonly loader = inject(DeliveryAreaLoader);
  protected readonly repository = inject(DeliveryAreaRepository);
  protected override readonly leavesTracesIn = [inject(DeliveryAreasStore)];
}
