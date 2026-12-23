// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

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
  'picking/waiting-picks': () =>
    import('@marketplace/warehouse/picking/widget-waiting-picks').then(
      (m) => m.WaitingPicksWidget,
    ),
  'packing/packed-today': () =>
    import('@marketplace/warehouse/packing/widget-packed-today').then(
      (m) => m.PackedTodayWidget,
    ),
  'dispatch/next-pickups': () =>
    import('@marketplace/warehouse/dispatch/widget-next-pickups').then(
      (m) => m.NextPickupsWidget,
    ),
  'stocktaking/last-count': () =>
    import('@marketplace/warehouse/stocktaking/widget-last-count').then(
      (m) => m.LastCountWidget,
    ),
  'returned-goods/returns-to-check': () =>
    import(
      '@marketplace/warehouse/returned-goods/widget-returns-to-check'
    ).then((m) => m.ReturnsToCheckWidget),
};
