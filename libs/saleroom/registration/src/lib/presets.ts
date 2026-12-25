import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'today/next-sale': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'auction-sale',
      title: 'Next sale',
      empty: 'No sale is planned',
      words: 'about',
      linkLabel: 'See the sale',
      sort: 'startsAt',
      filters: [{ name: 'status', value: 'planned' }],
      whenEmpty: 'say',
    },
  },
  'sales/sale-countdown': {
    like: 'records/explorer/record-countdown',
    options: {
      kind: 'auction-sale',
      title: 'The sale starts in',
      empty: 'No sale is planned',
      when: 'startsAt',
      linkLabel: 'See the sale',
      link: 'saleroom/sales/auction-sale',
      whenEmpty: 'say',
    },
  },
  'consignments/consignments-to-answer': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'consignment',
      title: 'Consignments to answer',
      empty: 'Nobody waits for an answer',
      as: 'rows',
      sort: 'receivedAt',
      filters: [{ name: 'status', value: 'offered' }],
      link: 'saleroom/consignments/consignment',
      whenEmpty: 'say',
    },
  },
  'lots/lots-without-pictures': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'lot',
      title: 'Lots without pictures',
      empty: 'Every lot has its picture',
      as: 'rows',
      sort: 'number',
      where: [{ name: 'picture', is: 'missing' }],
      link: 'saleroom/lots/lot',
      whenEmpty: 'say',
    },
  },
  'catalogs/catalog-preview': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'lot',
      title: 'From the catalog',
      empty: 'The catalog is still being written',
      as: 'carousel',
      count: 8,
      sort: 'number',
      whenEmpty: 'hide',
    },
  },
  'bidders/bidders-to-approve': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'bidder',
      title: 'Bidders to approve',
      empty: 'Nobody waits to be let in',
      as: 'table',
      sort: 'registeredAt',
      filters: [{ name: 'status', value: 'registered' }],
      link: 'saleroom/bidders/bidder',
      whenEmpty: 'say',
    },
  },
  'live/live-sale': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'lot',
      title: 'Under the hammer',
      empty: 'No sale is running right now',
      linkLabel: 'See the lot',
      sort: 'number',
      filters: [{ name: 'status', value: 'open' }],
      whenEmpty: 'say',
    },
  },
  'settlement/sale-total': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'lot',
      title: 'Sale total',
      empty: 'Nothing has been sold yet',
      by: 'status',
      sum: 'highest',
      partLabel: 'Lots',
      valueLabel: 'Total',
      whenEmpty: 'say',
    },
  },
};
