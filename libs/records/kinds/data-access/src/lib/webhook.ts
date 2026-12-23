import {
  WebhookLoader,
  WebhookRepository,
} from '@marketplace/entities/webhook/data-access';
import {
  WEBHOOK_STATUSES,
  Webhook,
  webhookTitle,
} from '@marketplace/entities/webhook/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load webhooks, and what is worth knowing about each. */
export const webhookData = recordData<Webhook>({
  loader: WebhookLoader,
  repository: WebhookRepository,
  label: 'Webhook',
  failed: 'We couldn’t load the webhooks',
  titleOf: webhookTitle,
  sort: 'name',
  statuses: WEBHOOK_STATUSES,
  choices: { status: WEBHOOK_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'createdAt', label: 'Made', kind: 'date' },
    { name: 'successRate', label: 'Delivered', kind: 'percentage' },
  ],
});
