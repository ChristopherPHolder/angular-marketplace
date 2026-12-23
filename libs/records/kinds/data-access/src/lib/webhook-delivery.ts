import {
  WebhookDeliveryLoader,
  WebhookDeliveryRepository,
} from '@marketplace/entities/webhook-delivery/data-access';
import {
  WEBHOOK_DELIVERY_STATUSES,
  WebhookDelivery,
  webhookDeliveryTitle,
} from '@marketplace/entities/webhook-delivery/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load messages, and what is worth knowing about each. */
export const webhookDeliveryData = recordData<WebhookDelivery>({
  loader: WebhookDeliveryLoader,
  repository: WebhookDeliveryRepository,
  label: 'Message',
  failed: 'We couldn’t load the messages',
  titleOf: webhookDeliveryTitle,
  sort: '-createdAt',
  statuses: WEBHOOK_DELIVERY_STATUSES,
  choices: { status: WEBHOOK_DELIVERY_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'createdAt', label: 'Made', kind: 'date' },
  ],
});
