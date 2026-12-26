import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'today/open-purchase-orders': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'purchase-order',
      title: 'Open purchase orders',
      empty: 'Nothing is on order',
      as: 'table',
      sort: '-createdAt',
      filters: [{ name: 'status', value: 'ordered' }],
      whenEmpty: 'say',
    },
  },
  'suppliers/supplier-card': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'supplier',
      title: 'Supplier in focus',
      empty: 'No supplier is approved yet',
      linkLabel: 'All suppliers',
      page: 'purchasing/suppliers',
      sort: 'name',
      filters: [{ name: 'status', value: 'approved' }],
      whenEmpty: 'say',
    },
  },
  'supplier-prices/price-changes': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'supplier-price',
      title: 'Supplier prices',
      empty: 'No prices were written down',
      as: 'rows',
      whenEmpty: 'say',
    },
  },
  'purchase-orders/late-deliveries': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'purchase-order',
      title: 'Late deliveries',
      empty: 'Nothing is late',
      as: 'rows',
      sort: 'expectedAt',
      filters: [{ name: 'status', value: 'ordered' }],
      where: [{ name: 'expectedAt', is: 'at most', than: 'now' }],
      link: 'purchasing/purchase-orders/purchase-order',
      whenEmpty: 'say',
    },
  },
  'reordering/reorder-suggestions': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'stock-item',
      title: 'Worth reordering',
      empty: 'Nothing is in stock yet',
      as: 'rows',
      sort: 'quantity',
      where: [{ name: 'quantity + onOrder', is: 'at most', than: 'reorderAt' }],
      whenEmpty: 'say',
    },
  },
  'approvals/purchases-to-approve': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'purchase-order',
      title: 'Purchases to approve',
      empty: 'Nothing waits for you',
      as: 'rows',
      sort: '-createdAt',
      filters: [{ name: 'status', value: 'waiting' }],
      link: 'purchasing/approvals/approve-a-purchase',
      whenEmpty: 'say',
    },
  },
  'supplier-bills/bills-to-check': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'invoice',
      title: 'Bills to check',
      empty: 'Every bill is checked',
      as: 'rows',
      sort: 'dueAt',
      filters: [
        { name: 'kind', value: 'purchase' },
        { name: 'status', value: 'open' },
      ],
      whenEmpty: 'say',
    },
  },
  'agreements/agreements-that-end-soon': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'document',
      title: 'Agreements that end soon',
      empty: 'No agreement is about to end',
      as: 'rows',
      sort: 'endsAt',
      filters: [
        { name: 'kind', value: 'contract' },
        { name: 'status', value: 'final' },
      ],
      link: 'purchasing/agreements/supply-agreement',
      whenEmpty: 'say',
    },
  },
  'supplier-quality/supplier-score': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'supplier',
      title: 'On time, by supplier',
      empty: 'No supplier has delivered yet',
      by: 'name',
      sum: 'onTime',
      partLabel: 'Supplier',
      valueLabel: 'On time in percent',
      count: 20,
      whenEmpty: 'say',
    },
  },
};
