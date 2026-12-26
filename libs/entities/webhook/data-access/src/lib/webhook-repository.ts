import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Webhook,
  WebhookDraft,
  WEBHOOK_KIND,
} from '@marketplace/entities/webhook/model';

/** The webhooks of the current market, from our own backend. */
@Service()
export class WebhookRepository extends KindRepository<Webhook, WebhookDraft> {
  readonly kind = WEBHOOK_KIND;
}
