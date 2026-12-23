// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/at-risk-orders': preset('records/explorer/record-list', {
    kind: 'order',
    title: 'Orders at risk',
    empty: 'No order is at risk',
    as: 'rows',
    sort: 'expectedAt',
    filters: [{ name: 'status', value: 'preparing' }],
    link: 'fulfilment/home/fulfilment-order',
    whenEmpty: 'say',
  }),
  'home/backlog': preset('records/explorer/record-breakdown', {
    kind: 'order',
    title: 'Backlog',
    empty: 'There is no backlog',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Orders',
    whenEmpty: 'say',
  }),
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
  'nodes/full-locations': preset('records/explorer/record-list', {
    kind: 'store',
    title: 'Full locations',
    empty: 'Every place has room',
    as: 'grid',
    sort: 'name',
    filters: [{ name: 'status', value: 'on-a-break' }],
    link: 'fulfilment/nodes/fulfilment-location',
    whenEmpty: 'say',
  }),
  'nodes/opening-hours': preset('records/explorer/record-list', {
    kind: 'store',
    title: 'Open places',
    empty: 'No places are open',
    as: 'table',
    sort: 'openedAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'fulfilment/nodes/fulfilment-location',
    whenEmpty: 'say',
  }),
  'availability-promise/low-availability': preset(
    'records/explorer/record-list',
    {
      kind: 'stock-item',
      title: 'Low availability',
      empty: 'Everything is available',
      as: 'rows',
      sort: 'quantity',
      filters: [{ name: 'status', value: 'available' }],
      link: 'fulfilment/availability-promise/availability-pool',
      whenEmpty: 'say',
    },
  ),
  'availability-promise/broken-promises': () =>
    import(
      '@marketplace/fulfilment/availability-promise/widget-broken-promises'
    ).then((m) => m.BrokenPromisesWidget),
  'availability-promise/next-replenishment': () =>
    import(
      '@marketplace/fulfilment/availability-promise/widget-next-replenishment'
    ).then((m) => m.NextReplenishmentWidget),
  'splits/parcels-per-order': preset('records/explorer/record-breakdown', {
    kind: 'shipment',
    title: 'Parcels per order',
    empty: 'No parcels yet',
    by: 'status',
    sum: 'parcels',
    partLabel: 'State',
    valueLabel: 'Parcels',
    whenEmpty: 'say',
  }),
  'splits/avoidable-splits': preset('records/explorer/record-list', {
    kind: 'order',
    title: 'Splits to avoid',
    empty: 'Nothing has to be split',
    as: 'rows',
    sort: 'placedAt',
    filters: [{ name: 'status', value: 'paid' }],
    whenEmpty: 'say',
  }),
  'splits/waiting-lines': preset('records/explorer/record-list', {
    kind: 'shipment',
    title: 'Waiting parcels',
    empty: 'No parcel is waiting',
    as: 'table',
    sort: 'expectedAt',
    filters: [{ name: 'status', value: 'preparing' }],
    link: 'fulfilment/splits/split-plan',
    whenEmpty: 'say',
  }),
  'backorders/oldest-backorder': () =>
    import('@marketplace/fulfilment/backorders/widget-oldest-backorder').then(
      (m) => m.OldestBackorderWidget,
    ),
  'backorders/incoming-stock': preset('records/explorer/record-list', {
    kind: 'purchase-order',
    title: 'Incoming stock',
    empty: 'Nothing is on the way',
    as: 'rows',
    sort: 'expectedAt',
    filters: [{ name: 'status', value: 'ordered' }],
    whenEmpty: 'say',
  }),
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
  'preorders/allocation-gap': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Allocation gaps',
    empty: 'Every preorder is covered',
    as: 'grid',
    sort: 'updatedAt',
    filters: [{ name: 'status', value: 'approved' }],
    link: 'fulfilment/preorders/preorder-campaign',
    whenEmpty: 'say',
  }),
  'store-fulfilment/waiting-in-store': preset('records/explorer/record-list', {
    kind: 'order',
    title: 'Waiting in store',
    empty: 'Nothing waits to be picked up',
    as: 'rows',
    sort: 'placedAt',
    filters: [{ name: 'status', value: 'ready' }],
    link: 'fulfilment/store-fulfilment/store-order',
    whenEmpty: 'say',
  }),
  'store-fulfilment/pick-time': preset('records/explorer/record-breakdown', {
    kind: 'order',
    title: 'Work by way of delivery',
    empty: 'Nothing to pick',
    by: 'deliveryMode',
    partLabel: 'Delivery',
    valueLabel: 'Orders',
    whenEmpty: 'say',
  }),
  'store-fulfilment/rejected-share': () =>
    import(
      '@marketplace/fulfilment/store-fulfilment/widget-rejected-share'
    ).then((m) => m.RejectedShareWidget),
  'dropship/unacknowledged': preset('records/explorer/record-list', {
    kind: 'order',
    title: 'Not yet acknowledged',
    empty: 'Every order is confirmed',
    as: 'table',
    sort: 'placedAt',
    filters: [{ name: 'status', value: 'placed' }],
    link: 'fulfilment/dropship/direct-shipment',
    whenEmpty: 'say',
  }),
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
  'exceptions/cause-of-the-day': preset('records/explorer/record-breakdown', {
    kind: 'case',
    title: 'Causes of the day',
    empty: 'No problems today',
    by: 'topic',
    partLabel: 'Cause',
    valueLabel: 'Cases',
    whenEmpty: 'say',
  }),
  'pickup-network/nearest-point': preset('records/explorer/record-list', {
    kind: 'address',
    title: 'Pickup points',
    empty: 'No pickup points yet',
    as: 'grid',
    sort: 'city',
    filters: [],
    whenEmpty: 'say',
  }),
  'pickup-network/shelf-space': () =>
    import('@marketplace/fulfilment/pickup-network/widget-shelf-space').then(
      (m) => m.ShelfSpaceWidget,
    ),
  'pickup-network/expiring-holds': preset('records/explorer/record-list', {
    kind: 'store',
    title: 'Holds about to end',
    empty: 'No hold is expiring',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'on-a-break' }],
    link: 'fulfilment/pickup-network/pickup-point',
    whenEmpty: 'say',
  }),
  'peak-readiness/forecast-load': () =>
    import('@marketplace/fulfilment/peak-readiness/widget-forecast-load').then(
      (m) => m.ForecastLoadWidget,
    ),
  'peak-readiness/open-actions': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Open actions',
    empty: 'Everything is prepared',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'fulfilment/peak-readiness/peak-plan',
    whenEmpty: 'say',
  }),
  'peak-readiness/capacity-gap': () =>
    import('@marketplace/fulfilment/peak-readiness/widget-capacity-gap').then(
      (m) => m.CapacityGapWidget,
    ),
};
