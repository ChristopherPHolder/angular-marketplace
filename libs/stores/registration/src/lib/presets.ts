import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'today/store-sales': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'order',
      title: 'Sales by way of delivery',
      empty: 'Nothing was sold yet',
      by: 'deliveryMode',
      sum: 'total',
      partLabel: 'Way',
      valueLabel: 'Sales',
      shares: true,
      names: [
        { value: 'pickup', label: 'Picked up' },
        { value: 'parcel', label: 'Sent as a parcel' },
        { value: 'freight', label: 'Sent as freight' },
      ],
      count: 20,
      whenEmpty: 'say',
    },
  },
  'directory/store-status': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'store',
      title: 'Our stores',
      empty: 'There are no stores yet',
      as: 'grid',
      sort: 'name',
      link: 'stores/directory/store',
      whenEmpty: 'say',
    },
  },
  'counter/last-receipts': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'payment',
      title: 'Last receipts',
      empty: 'Nothing was paid yet',
      as: 'rows',
      sort: '-createdAt',
      whenEmpty: 'say',
    },
  },
  'tills/cash-difference': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'till',
      title: 'Tills',
      empty: 'There are no tills',
      as: 'rows',
      link: 'stores/tills/till',
      whenEmpty: 'say',
    },
  },
  'pickup-desk/waiting-pickups': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'order',
      title: 'Waiting to be picked up',
      empty: 'Nobody has an order waiting',
      as: 'rows',
      sort: 'placedAt',
      filters: [{ name: 'status', value: 'ready' }],
      whenEmpty: 'say',
    },
  },
  'store-stock/stock-in-stores': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'stock-item',
      title: 'In stock',
      empty: 'The shelves are empty',
      as: 'table',
      sort: '-quantity',
      whenEmpty: 'say',
    },
  },
  'comparison/best-stores': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'metric',
      title: 'Stores compared',
      empty: 'Nothing was measured yet',
      by: 'label',
      sum: 'value',
      partLabel: 'Store',
      valueLabel: 'Result',
      count: 20,
      whenEmpty: 'say',
    },
  },
};
