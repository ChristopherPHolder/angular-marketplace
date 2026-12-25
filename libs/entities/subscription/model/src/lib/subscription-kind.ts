import { describeKind } from '@marketplace/core/kinds/util';

import type { Subscription } from './subscription';
import {
  SUBSCRIPTION_PERIOD_OPTIONS,
  SUBSCRIPTION_STATUSES,
} from './subscription-options';

/** Everything the shared views, pages, stores and sources know about subscriptions. */
export const SUBSCRIPTION_KIND = describeKind<Subscription>({
  name: 'subscription',
  plural: 'subscriptions',
  label: 'Subscription',
  labelMany: 'Subscriptions',
  icon: 'calendar',
  title: '{planName}: {userName}',
  sort: 'nextAt',
  search: ['planName', 'userName'],
  statuses: SUBSCRIPTION_STATUSES,
  way: ['trial', 'active', 'overdue'],
  look: {
    amount: 'price',
    facts: ['price', 'period', 'nextAt'],
    moment: 'startedAt',
    highlighted: ['price', 'nextAt'],
  },
  fields: [
    {
      name: 'planId',
      label: 'Plan',
      kind: 'reference',
      to: 'plan',
      nameField: 'planName',
    },
    {
      name: 'userId',
      label: 'Subscriber',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    { name: 'price', label: 'Price', kind: 'money' },
    {
      name: 'period',
      label: 'Paid',
      kind: 'choice',
      options: SUBSCRIPTION_PERIOD_OPTIONS,
    },
    { name: 'quantity', label: 'How many', kind: 'number' },
    { name: 'nextAt', label: 'Next payment', kind: 'date' },
    { name: 'startedAt', label: 'Since', kind: 'date', system: true },
    {
      name: 'payments',
      label: 'Payments so far',
      kind: 'number',
      system: true,
    },
  ],
});
