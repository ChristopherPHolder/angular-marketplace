import { KindViews } from '@marketplace/core/kinds/util';
import { Webhook, WEBHOOK_KIND } from '@marketplace/entities/webhook/model';
import { WebhookHighlight } from './webhook-highlight/webhook-highlight';

/** What only webhooks have, for the views and pages that all kinds share. */
export const WEBHOOK_VIEWS: KindViews<Webhook> = {
  kind: WEBHOOK_KIND,
  highlight: WebhookHighlight,
};
