import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'today/warehouse-load': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'task',
      title: 'Load of the warehouse',
      empty: 'There is nothing to do right now',
      by: 'status',
      partLabel: 'State',
      valueLabel: 'Tasks',
      shares: true,
      names: [
        { value: 'open', label: 'Waiting to be started' },
        { value: 'doing', label: 'Being done' },
        { value: 'waiting', label: 'On hold' },
      ],
      count: 20,
      whenEmpty: 'say',
    },
  },
  'receiving/arrivals-today': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'purchase-order',
      title: 'Arriving next',
      empty: 'No deliveries are expected',
      as: 'rows',
      sort: 'expectedAt',
      filters: [{ name: 'status', value: 'ordered' }],
      whenEmpty: 'say',
    },
  },
  'stock/running-low': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'stock-item',
      title: 'Running low',
      empty: 'Nothing is in stock yet',
      as: 'rows',
      sort: 'quantity',
      where: [{ name: 'quantity', is: 'at most', than: 'reorderAt' }],
      link: 'warehouse/stock/stock-item',
      whenEmpty: 'say',
    },
  },
  'picking/waiting-picks': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'order',
      title: 'Waiting to be picked',
      empty: 'Everything is picked',
      as: 'rows',
      sort: 'placedAt',
      filters: [{ name: 'status', value: 'paid' }],
      whenEmpty: 'say',
    },
  },
  'packing/packed-today': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'shipment',
      title: 'Packed and ready',
      empty: 'No parcels are waiting',
      as: 'rows',
      sort: '-sentAt',
      filters: [{ name: 'status', value: 'preparing' }],
      whenEmpty: 'say',
    },
  },
  'dispatch/next-pickups': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'shipment',
      title: 'Next pickups',
      empty: 'Nothing is waiting for a carrier',
      as: 'rows',
      sort: 'expectedAt',
      filters: [{ name: 'status', value: 'preparing' }],
      whenEmpty: 'say',
    },
  },
  'stocktaking/last-count': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'stock-item',
      title: 'Counted recently',
      empty: 'Nothing was counted yet',
      as: 'rows',
      sort: '-countedAt',
      whenEmpty: 'say',
    },
  },
  'returned-goods/returns-to-check': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'claim',
      title: 'Returns to check',
      empty: 'Nothing came back',
      as: 'rows',
      sort: 'openedAt',
      filters: [{ name: 'status', value: 'open' }],
      whenEmpty: 'say',
    },
  },
};
