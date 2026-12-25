import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Webhook } from '@marketplace/entities/webhook/model';
import { WebhookRepository } from './webhook-repository';

/** Loads webhooks for a page, and follows what is asked for. */
@Service()
export class WebhookLoader extends KindLoader<Webhook> {
  protected readonly repository = inject(WebhookRepository);
}
