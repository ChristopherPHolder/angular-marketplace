import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'today/workshop-load': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'repair',
      title: 'Workshop load',
      empty: 'The workshop has nothing to do',
      by: 'status',
      partLabel: 'Step',
      valueLabel: 'Repairs',
      whenEmpty: 'say',
    },
  },
  'intake/waiting-items': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'repair',
      title: 'Waiting to be looked at',
      empty: 'Nothing waits to be looked at',
      as: 'rows',
      sort: 'receivedAt',
      filters: [{ name: 'status', value: 'received' }],
      whenEmpty: 'say',
    },
  },
  'grading/grades-this-month': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'listing',
      title: 'Grades this month',
      empty: 'Nothing has been graded yet',
      by: 'attributes.condition',
      partLabel: 'Grade',
      valueLabel: 'Items',
      whenEmpty: 'say',
    },
  },
  'estimates/estimates-to-approve': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'quote',
      title: 'Estimates to approve',
      empty: 'No estimate waits for a yes',
      as: 'table',
      sort: 'validUntil',
      filters: [{ name: 'status', value: 'offered' }],
      whenEmpty: 'say',
    },
  },
  'spare-parts/missing-parts': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'stock-item',
      title: 'Missing parts',
      empty: 'All parts are there',
      as: 'table',
      sort: 'quantity',
      where: [{ name: 'quantity', is: 'at most', than: 'reorderAt' }],
      whenEmpty: 'say',
    },
  },
};
