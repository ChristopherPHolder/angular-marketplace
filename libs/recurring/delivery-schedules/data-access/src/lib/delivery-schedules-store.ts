import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Subscription,
  SubscriptionDraft,
} from '@marketplace/entities/subscription/model';
import {
  SubscriptionLoader,
  SubscriptionRepository,
} from '@marketplace/entities/subscription/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** When subscribed goods are sent. */
@Service()
export class DeliverySchedulesStore extends KindStore<
  Subscription,
  SubscriptionDraft
> {
  protected readonly domain = 'recurring/delivery-schedules';
  protected readonly loader = inject(SubscriptionLoader);
  protected readonly repository = inject(SubscriptionRepository);
  protected override readonly moves = ['active', 'paused'] as const;
  readonly shipments = moreOf(ShipmentLoader);
  readonly shipment = oneOf(ShipmentLoader);
}
