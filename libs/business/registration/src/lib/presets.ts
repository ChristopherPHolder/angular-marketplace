import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'today/company-spending': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'order',
      title: 'Company spending',
      empty: 'Nothing has been ordered yet',
      by: 'status',
      sum: 'total',
      partLabel: 'Orders',
      valueLabel: 'Spent',
      whenEmpty: 'say',
    },
  },
  'requisitions/my-purchase-requests': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'requisition',
      title: 'My purchase requests',
      empty: 'You haven’t asked for anything yet',
      as: 'rows',
      count: 5,
      sort: '-createdAt',
      mine: 'requesterId',
      link: 'business/requisitions/purchase-request',
      whenEmpty: 'say',
    },
  },
  'approvals/requests-to-approve': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'requisition',
      title: 'Waiting for your approval',
      empty: 'Nothing waits for your approval',
      as: 'table',
      sort: 'neededBy',
      filters: [{ name: 'status', value: 'waiting' }],
      whenEmpty: 'say',
    },
  },
  'team-budgets/budget-left': {
    like: 'records/explorer/record-progress',
    options: {
      kind: 'budget',
      title: 'Budget left',
      empty: 'There are no budgets yet',
      done: 'active',
      sum: 'spent',
      whole: 'amount',
      reached: 'spent',
      open: 'left',
      whenEmpty: 'say',
    },
  },
  'spending/spending-by-team': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'metric',
      title: 'Spending by team',
      empty: 'No team has spent anything yet',
      by: 'label',
      sum: 'value',
      partLabel: 'Team',
      valueLabel: 'Spent',
      whenEmpty: 'say',
    },
  },
};
