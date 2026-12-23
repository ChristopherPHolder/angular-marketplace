import {
  WebhookCard,
  WebhookHighlight,
  WebhookInspector,
  WebhookLabel,
  WebhookRow,
  WebhookWays,
} from '@marketplace/entities/webhook/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws webhooks. */
export const webhookViews: RecordViews = {
  input: 'webhook',
  inputs: 'webhooks',
  ways: WebhookWays,
  row: WebhookRow,
  card: WebhookCard,
  label: WebhookLabel,
  inspector: WebhookInspector,
  looks: [WebhookLabel, WebhookHighlight, WebhookCard],
};
