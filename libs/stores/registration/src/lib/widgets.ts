// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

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
  'tills/cash-difference': () =>
    import('@marketplace/stores/tills/widget-cash-difference').then(
      (m) => m.CashDifferenceWidget,
    ),
  'pickup-desk/waiting-pickups': () =>
    import('@marketplace/stores/pickup-desk/widget-waiting-pickups').then(
      (m) => m.WaitingPickupsWidget,
    ),
  'store-stock/stock-in-stores': () =>
    import('@marketplace/stores/store-stock/widget-stock-in-stores').then(
      (m) => m.StockInStoresWidget,
    ),
  'appointments/next-appointments': () =>
    import('@marketplace/stores/appointments/widget-next-appointments').then(
      (m) => m.NextAppointmentsWidget,
    ),
  'comparison/best-stores': () =>
    import('@marketplace/stores/comparison/widget-best-stores').then(
      (m) => m.BestStoresWidget,
    ),
};
