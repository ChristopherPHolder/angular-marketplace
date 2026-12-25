import { describeKind } from '@marketplace/core/kinds/util';

import type { Plan } from './plan';
import { PLAN_PERIOD_OPTIONS, PLAN_STATUSES } from './plan-options';

/** Everything the shared views, pages, stores and sources know about plans. */
export const PLAN_KIND = describeKind<Plan>({
  name: 'plan',
  plural: 'plans',
  label: 'Plan',
  labelMany: 'Plans',
  icon: 'tag',
  title: 'name',
  sort: 'name',
  search: ['name', 'summary'],
  statuses: PLAN_STATUSES,
  way: ['draft', 'offered', 'retired'],
  look: {
    amount: 'price',
    facts: ['price', 'period', 'subscribers'],
    text: 'summary',
    highlighted: ['price', 'subscribers'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'summary', label: 'In short', kind: 'long-text', optional: true },
    { name: 'price', label: 'Price', kind: 'money' },
    {
      name: 'period',
      label: 'Paid',
      kind: 'choice',
      options: PLAN_PERIOD_OPTIONS,
    },
    { name: 'features', label: 'What is in it', kind: 'list' },
    { name: 'trialDays', label: 'Free to try', kind: 'number', unit: 'day' },
    { name: 'subscribers', label: 'Subscribers', kind: 'number', system: true },
  ],
});
