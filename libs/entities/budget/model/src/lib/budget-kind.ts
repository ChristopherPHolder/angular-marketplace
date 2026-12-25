import { describeKind } from '@marketplace/core/kinds/util';

import type { Budget } from './budget';
import { BUDGET_PERIOD_OPTIONS, BUDGET_STATUSES } from './budget-options';

/** Everything the shared views, pages, stores and sources know about budgets. */
export const BUDGET_KIND = describeKind<Budget>({
  name: 'budget',
  plural: 'budgets',
  label: 'Budget',
  labelMany: 'Budgets',
  icon: 'chart',
  title: 'title',
  sort: 'title',
  search: ['title', 'team', 'companyName', 'ownerName'],
  statuses: BUDGET_STATUSES,
  look: {
    subtitle: 'companyName',
    amount: 'amount',
    facts: ['team', 'period', 'endsAt'],
    moment: 'endsAt',
    highlighted: ['amount', 'spent'],
  },
  fields: [
    { name: 'title', label: 'Name', kind: 'text' },
    {
      name: 'companyId',
      label: 'Company',
      kind: 'reference',
      to: 'company',
      nameField: 'companyName',
    },
    { name: 'team', label: 'Team', kind: 'text', optional: true },
    {
      name: 'period',
      label: 'Per',
      kind: 'choice',
      options: BUDGET_PERIOD_OPTIONS,
    },
    { name: 'amount', label: 'Budget', kind: 'money' },
    { name: 'spent', label: 'Spent', kind: 'money', system: true },
    { name: 'warnAt', label: 'Warn at', kind: 'percentage' },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'startsAt', label: 'From', kind: 'date' },
    { name: 'endsAt', label: 'Until', kind: 'date' },
  ],
});
