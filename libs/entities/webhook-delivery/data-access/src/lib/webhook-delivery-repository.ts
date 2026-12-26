import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  WebhookDelivery,
  WebhookDeliveryDraft,
  WEBHOOK_DELIVERY_KIND,
} from '@marketplace/entities/webhook-delivery/model';

/** The messages of the current market, from our own backend. */
@Service()
export class WebhookDeliveryRepository extends KindRepository<
  WebhookDelivery,
  WebhookDeliveryDraft
> {
  readonly kind = WEBHOOK_DELIVERY_KIND;
}
