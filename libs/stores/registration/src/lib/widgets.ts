// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'today/store-sales': () =>
    import('@marketplace/stores/today/widget-store-sales').then(
      (m) => m.StoreSalesWidget,
    ),
  'directory/store-status': () =>
    import('@marketplace/stores/directory/widget-store-status').then(
      (m) => m.StoreStatusWidget,
    ),
  'counter/last-receipts': () =>
    import('@marketplace/stores/counter/widget-last-receipts').then(
      (m) => m.LastReceiptsWidget,
    ),
  'tills/cash-difference': preset('records/explorer/record-list', {
    kind: 'till',
    title: 'Tills',
    empty: 'There are no tills',
    as: 'rows',
    filters: [],
    link: 'stores/tills/till',
    whenEmpty: 'say',
  }),
  'pickup-desk/waiting-pickups': preset('records/explorer/record-list', {
    kind: 'order',
    title: 'Waiting to be picked up',
    empty: 'Nobody has an order waiting',
    as: 'rows',
    sort: 'placedAt',
    filters: [{ name: 'status', value: 'ready' }],
    whenEmpty: 'say',
  }),
  'store-stock/stock-in-stores': preset('records/explorer/record-list', {
    kind: 'stock-item',
    title: 'In stock',
    empty: 'The shelves are empty',
    as: 'table',
    sort: '-quantity',
    filters: [],
    whenEmpty: 'say',
  }),
  'appointments/next-appointments': () =>
    import('@marketplace/stores/appointments/widget-next-appointments').then(
      (m) => m.NextAppointmentsWidget,
    ),
  'comparison/best-stores': () =>
    import('@marketplace/stores/comparison/widget-best-stores').then(
      (m) => m.BestStoresWidget,
    ),
};
