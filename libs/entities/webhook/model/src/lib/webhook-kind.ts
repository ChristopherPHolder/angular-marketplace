import { describeKind } from '@marketplace/core/kinds/util';

import type { Webhook } from './webhook';
import { WEBHOOK_STATUSES } from './webhook-options';

/** Everything the shared views, pages, stores and sources know about webhooks. */
export const WEBHOOK_KIND = describeKind<Webhook>({
  name: 'webhook',
  plural: 'webhooks',
  label: 'Webhook',
  labelMany: 'Webhooks',
  icon: 'webhook',
  title: 'name',
  sort: 'name',
  search: ['name', 'address', 'topics'],
  statuses: WEBHOOK_STATUSES,
  look: {
    subtitle: 'address',
    facts: ['successRate', 'lastDeliveryAt'],
    moment: 'lastDeliveryAt',
    highlighted: ['topics', 'successRate'],
    usual: 'active',
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'address', label: 'Address', kind: 'text' },
    {
      name: 'ownerId',
      label: 'Belongs to',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    {
      name: 'appId',
      label: 'App',
      kind: 'reference',
      optional: true,
      to: 'app',
      nameField: 'appName',
    },
    { name: 'topics', label: 'When', kind: 'list' },
    { name: 'secretHint', label: 'Signed with', kind: 'text', system: true },
    {
      name: 'failuresInARow',
      label: 'Failures in a row',
      kind: 'number',
      system: true,
    },
    {
      name: 'successRate',
      label: 'Delivered',
      kind: 'percentage',
      system: true,
    },
    {
      name: 'lastDeliveryAt',
      label: 'Last message',
      kind: 'date',
      optional: true,
      system: true,
    },
    { name: 'createdAt', label: 'Made', kind: 'date', system: true },
  ],
});
