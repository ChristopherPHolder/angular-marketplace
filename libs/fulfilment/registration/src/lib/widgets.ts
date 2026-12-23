// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/at-risk-orders': () =>
    import('@marketplace/fulfilment/home/widget-at-risk-orders').then(
      (m) => m.AtRiskOrdersWidget,
    ),
  'home/backlog': () =>
    import('@marketplace/fulfilment/home/widget-backlog').then(
      (m) => m.BacklogWidget,
    ),
  'home/cut-off-clock': () =>
    import('@marketplace/fulfilment/home/widget-cut-off-clock').then(
      (m) => m.CutOffClockWidget,
    ),
  'sourcing-rules/split-rate': () =>
    import('@marketplace/fulfilment/sourcing-rules/widget-split-rate').then(
      (m) => m.SplitRateWidget,
    ),
  'sourcing-rules/top-source': () =>
    import('@marketplace/fulfilment/sourcing-rules/widget-top-source').then(
      (m) => m.TopSourceWidget,
    ),
  'sourcing-rules/fallbacks-today': () =>
    import(
      '@marketplace/fulfilment/sourcing-rules/widget-fallbacks-today'
    ).then((m) => m.FallbacksTodayWidget),
  'nodes/capacity-today': () =>
    import('@marketplace/fulfilment/nodes/widget-capacity-today').then(
      (m) => m.CapacityTodayWidget,
    ),
  'nodes/full-locations': () =>
    import('@marketplace/fulfilment/nodes/widget-full-locations').then(
      (m) => m.FullLocationsWidget,
    ),
  'nodes/opening-hours': () =>
    import('@marketplace/fulfilment/nodes/widget-opening-hours').then(
      (m) => m.OpeningHoursWidget,
    ),
  'availability-promise/low-availability': () =>
    import(
      '@marketplace/fulfilment/availability-promise/widget-low-availability'
    ).then((m) => m.LowAvailabilityWidget),
  'availability-promise/broken-promises': () =>
    import(
      '@marketplace/fulfilment/availability-promise/widget-broken-promises'
    ).then((m) => m.BrokenPromisesWidget),
  'availability-promise/next-replenishment': () =>
    import(
      '@marketplace/fulfilment/availability-promise/widget-next-replenishment'
    ).then((m) => m.NextReplenishmentWidget),
  'splits/parcels-per-order': () =>
    import('@marketplace/fulfilment/splits/widget-parcels-per-order').then(
      (m) => m.ParcelsPerOrderWidget,
    ),
  'splits/avoidable-splits': () =>
    import('@marketplace/fulfilment/splits/widget-avoidable-splits').then(
      (m) => m.AvoidableSplitsWidget,
    ),
  'splits/waiting-lines': () =>
    import('@marketplace/fulfilment/splits/widget-waiting-lines').then(
      (m) => m.WaitingLinesWidget,
    ),
  'backorders/oldest-backorder': () =>
    import('@marketplace/fulfilment/backorders/widget-oldest-backorder').then(
      (m) => m.OldestBackorderWidget,
    ),
  'backorders/incoming-stock': () =>
    import('@marketplace/fulfilment/backorders/widget-incoming-stock').then(
      (m) => m.IncomingStockWidget,
    ),
  'backorders/customers-to-tell': () =>
    import('@marketplace/fulfilment/backorders/widget-customers-to-tell').then(
      (m) => m.CustomersToTellWidget,
    ),
  'preorders/units-reserved': () =>
    import('@marketplace/fulfilment/preorders/widget-units-reserved').then(
      (m) => m.UnitsReservedWidget,
    ),
  'preorders/launch-countdown': () =>
    import('@marketplace/fulfilment/preorders/widget-launch-countdown').then(
      (m) => m.LaunchCountdownWidget,
    ),
  'preorders/allocation-gap': () =>
    import('@marketplace/fulfilment/preorders/widget-allocation-gap').then(
      (m) => m.AllocationGapWidget,
    ),
  'store-fulfilment/waiting-in-store': () =>
    import(
      '@marketplace/fulfilment/store-fulfilment/widget-waiting-in-store'
    ).then((m) => m.WaitingInStoreWidget),
  'store-fulfilment/pick-time': () =>
    import('@marketplace/fulfilment/store-fulfilment/widget-pick-time').then(
      (m) => m.PickTimeWidget,
    ),
  'store-fulfilment/rejected-share': () =>
    import(
      '@marketplace/fulfilment/store-fulfilment/widget-rejected-share'
    ).then((m) => m.RejectedShareWidget),
  'dropship/unacknowledged': () =>
    import('@marketplace/fulfilment/dropship/widget-unacknowledged').then(
      (m) => m.UnacknowledgedWidget,
    ),
  'dropship/supplier-delay': () =>
    import('@marketplace/fulfilment/dropship/widget-supplier-delay').then(
      (m) => m.SupplierDelayWidget,
    ),
  'dropship/tracking-gaps': () =>
    import('@marketplace/fulfilment/dropship/widget-tracking-gaps').then(
      (m) => m.TrackingGapsWidget,
    ),
  'exceptions/new-exceptions': () =>
    import('@marketplace/fulfilment/exceptions/widget-new-exceptions').then(
      (m) => m.NewExceptionsWidget,
    ),
  'exceptions/oldest-open': () =>
    import('@marketplace/fulfilment/exceptions/widget-oldest-open').then(
      (m) => m.OldestOpenWidget,
    ),
  'exceptions/cause-of-the-day': () =>
    import('@marketplace/fulfilment/exceptions/widget-cause-of-the-day').then(
      (m) => m.CauseOfTheDayWidget,
    ),
  'pickup-network/nearest-point': () =>
    import('@marketplace/fulfilment/pickup-network/widget-nearest-point').then(
      (m) => m.NearestPointWidget,
    ),
  'pickup-network/shelf-space': () =>
    import('@marketplace/fulfilment/pickup-network/widget-shelf-space').then(
      (m) => m.ShelfSpaceWidget,
    ),
  'pickup-network/expiring-holds': () =>
    import('@marketplace/fulfilment/pickup-network/widget-expiring-holds').then(
      (m) => m.ExpiringHoldsWidget,
    ),
  'peak-readiness/forecast-load': () =>
    import('@marketplace/fulfilment/peak-readiness/widget-forecast-load').then(
      (m) => m.ForecastLoadWidget,
    ),
  'peak-readiness/open-actions': () =>
    import('@marketplace/fulfilment/peak-readiness/widget-open-actions').then(
      (m) => m.OpenActionsWidget,
    ),
  'peak-readiness/capacity-gap': () =>
    import('@marketplace/fulfilment/peak-readiness/widget-capacity-gap').then(
      (m) => m.CapacityGapWidget,
    ),
};
