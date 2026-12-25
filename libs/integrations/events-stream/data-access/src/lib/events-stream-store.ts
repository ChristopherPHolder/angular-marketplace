import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Webhook, WebhookDraft } from '@marketplace/entities/webhook/model';
import {
  WebhookLoader,
  WebhookRepository,
} from '@marketplace/entities/webhook/data-access';
import { NotificationLoader } from '@marketplace/entities/notification/data-access';

/** Telling other systems when something happens. */
@Service()
export class EventsStreamStore extends KindStore<Webhook, WebhookDraft> {
  protected readonly domain = 'integrations/events-stream';
  protected readonly loader = inject(WebhookLoader);
  protected readonly repository = inject(WebhookRepository);
  protected override readonly moves = ['active', 'paused'] as const;
  readonly notifications = moreOf(NotificationLoader);
  readonly notification = oneOf(NotificationLoader);
}
