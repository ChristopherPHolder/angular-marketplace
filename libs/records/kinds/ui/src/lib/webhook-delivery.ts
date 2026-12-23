import {
  WebhookDeliveryCard,
  WebhookDeliveryHighlight,
  WebhookDeliveryInspector,
  WebhookDeliveryLabel,
  WebhookDeliveryRow,
  WebhookDeliveryWays,
} from '@marketplace/entities/webhook-delivery/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws messages. */
export const webhookDeliveryViews: RecordViews = {
  input: 'webhookDelivery',
  inputs: 'webhookDeliveries',
  ways: WebhookDeliveryWays,
  row: WebhookDeliveryRow,
  card: WebhookDeliveryCard,
  label: WebhookDeliveryLabel,
  inspector: WebhookDeliveryInspector,
  isReadOnly: true,
  looks: [WebhookDeliveryLabel, WebhookDeliveryHighlight, WebhookDeliveryCard],
};
