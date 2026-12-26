import { describeKind } from '@marketplace/core/kinds/util';

import type { WebhookDelivery } from './webhook-delivery';
import { WEBHOOK_DELIVERY_STATUSES } from './webhook-delivery-options';

/** Everything the shared views, pages, stores and sources know about messages. */
export const WEBHOOK_DELIVERY_KIND = describeKind<WebhookDelivery>({
  name: 'webhook-delivery',
  plural: 'webhook-deliveries',
  label: 'Message',
  labelMany: 'Messages',
  icon: 'send',
  title: '{webhookName}: {topic}',
  sort: '-createdAt',
  search: ['topic', 'webhookName'],
  statuses: WEBHOOK_DELIVERY_STATUSES,
  look: {
    subtitle: 'webhookName',
    facts: ['createdAt', 'nextAttemptAt'],
    moment: 'createdAt',
    highlighted: ['attempts', 'nextAttemptAt'],
  },
  fields: [
    {
      name: 'webhookId',
      label: 'Webhook',
      kind: 'reference',
      to: 'webhook',
      nameField: 'webhookName',
    },
    { name: 'topic', label: 'Topic', kind: 'text' },
    { name: 'body', label: 'What we sent', kind: 'record' },
    {
      name: 'attempts',
      label: 'Attempts',
      kind: 'items',
      system: true,
      fields: [
        { name: 'at', label: 'When', kind: 'date' },
        { name: 'statusCode', label: 'Answer', kind: 'number', optional: true },
        {
          name: 'milliseconds',
          label: 'Took',
          kind: 'number',
          unit: 'millisecond',
        },
        {
          name: 'answer',
          label: 'What they said',
          kind: 'text',
          optional: true,
        },
      ],
    },
    {
      name: 'nextAttemptAt',
      label: 'Next attempt',
      kind: 'date',
      optional: true,
      system: true,
    },
    { name: 'createdAt', label: 'Made', kind: 'date', system: true },
  ],
});
