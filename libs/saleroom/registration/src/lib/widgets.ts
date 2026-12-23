// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'today/next-sale': () =>
    import('@marketplace/saleroom/today/widget-next-sale').then(
      (m) => m.NextSaleWidget,
    ),
  'sales/sale-countdown': () =>
    import('@marketplace/saleroom/sales/widget-sale-countdown').then(
      (m) => m.SaleCountdownWidget,
    ),
  'consignments/consignments-to-answer': preset(
    'records/explorer/record-list',
    {
      kind: 'consignment',
      title: 'Consignments to answer',
      empty: 'Nobody waits for an answer',
      as: 'rows',
      sort: 'receivedAt',
      filters: [{ name: 'status', value: 'offered' }],
      link: 'saleroom/consignments/consignment',
      whenEmpty: 'say',
    },
  ),
  'lots/lots-without-pictures': () =>
    import('@marketplace/saleroom/lots/widget-lots-without-pictures').then(
      (m) => m.LotsWithoutPicturesWidget,
    ),
  'catalogs/catalog-preview': preset('records/explorer/record-list', {
    kind: 'lot',
    title: 'From the catalog',
    empty: 'The catalog is still being written',
    as: 'carousel',
    count: 8,
    sort: 'number',
    filters: [],
    whenEmpty: 'hide',
  }),
  'bidders/bidders-to-approve': preset('records/explorer/record-list', {
    kind: 'bidder',
    title: 'Bidders to approve',
    empty: 'Nobody waits to be let in',
    as: 'table',
    sort: 'registeredAt',
    filters: [{ name: 'status', value: 'registered' }],
    link: 'saleroom/bidders/bidder',
    whenEmpty: 'say',
  }),
  'live/live-sale': () =>
    import('@marketplace/saleroom/live/widget-live-sale').then(
      (m) => m.LiveSaleWidget,
    ),
  'settlement/sale-total': preset('records/explorer/record-breakdown', {
    kind: 'lot',
    title: 'Sale total',
    empty: 'Nothing has been sold yet',
    by: 'status',
    sum: 'highest',
    partLabel: 'Lots',
    valueLabel: 'Total',
    whenEmpty: 'say',
  }),
};
