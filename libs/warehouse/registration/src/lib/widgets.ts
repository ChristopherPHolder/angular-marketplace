// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'today/warehouse-load': () =>
    import('@marketplace/warehouse/today/widget-warehouse-load').then(
      (m) => m.WarehouseLoadWidget,
    ),
  'receiving/arrivals-today': () =>
    import('@marketplace/warehouse/receiving/widget-arrivals-today').then(
      (m) => m.ArrivalsTodayWidget,
    ),
  'places/free-space': () =>
    import('@marketplace/warehouse/places/widget-free-space').then(
      (m) => m.FreeSpaceWidget,
    ),
  'stock/running-low': () =>
    import('@marketplace/warehouse/stock/widget-running-low').then(
      (m) => m.RunningLowWidget,
    ),
  'picking/waiting-picks': preset('records/explorer/record-list', {
    kind: 'order',
    title: 'Waiting to be picked',
    empty: 'Everything is picked',
    as: 'rows',
    sort: 'placedAt',
    filters: [{ name: 'status', value: 'paid' }],
    whenEmpty: 'say',
  }),
  'packing/packed-today': () =>
    import('@marketplace/warehouse/packing/widget-packed-today').then(
      (m) => m.PackedTodayWidget,
    ),
  'dispatch/next-pickups': preset('records/explorer/record-list', {
    kind: 'shipment',
    title: 'Next pickups',
    empty: 'Nothing is waiting for a carrier',
    as: 'rows',
    sort: 'expectedAt',
    filters: [{ name: 'status', value: 'preparing' }],
    whenEmpty: 'say',
  }),
  'stocktaking/last-count': () =>
    import('@marketplace/warehouse/stocktaking/widget-last-count').then(
      (m) => m.LastCountWidget,
    ),
  'returned-goods/returns-to-check': preset('records/explorer/record-list', {
    kind: 'claim',
    title: 'Returns to check',
    empty: 'Nothing came back',
    as: 'rows',
    sort: 'openedAt',
    filters: [{ name: 'status', value: 'open' }],
    whenEmpty: 'say',
  }),
};
