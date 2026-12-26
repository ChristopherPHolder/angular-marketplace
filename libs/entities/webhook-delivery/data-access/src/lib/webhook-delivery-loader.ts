import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';
import { WebhookDeliveryRepository } from './webhook-delivery-repository';

/** Loads messages for a page, and follows what is asked for. */
@Service()
export class WebhookDeliveryLoader extends KindLoader<WebhookDelivery> {
  protected readonly repository = inject(WebhookDeliveryRepository);
}
