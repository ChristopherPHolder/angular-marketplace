import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Webhook, WebhookDraft } from '@marketplace/entities/webhook/model';
import {
  WebhookLoader,
  WebhookRepository,
} from '@marketplace/entities/webhook/data-access';
import { WebhookDeliveryLoader } from '@marketplace/entities/webhook-delivery/data-access';

/** Telling other programs what happened. */
@Service()
export class WebhooksStore extends KindStore<Webhook, WebhookDraft> {
  protected readonly domain = 'developers/webhooks';
  protected readonly loader = inject(WebhookLoader);
  protected readonly repository = inject(WebhookRepository);
  protected override readonly moves = ['active', 'paused'] as const;
  readonly webhookDeliveries = moreOf(WebhookDeliveryLoader);
  readonly webhookDelivery = oneOf(WebhookDeliveryLoader);
}
