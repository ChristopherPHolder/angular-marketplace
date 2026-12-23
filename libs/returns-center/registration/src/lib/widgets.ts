// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/returns-today': preset('records/explorer/record-list', {
    kind: 'claim',
    title: 'Returns coming in',
    empty: 'No returns today',
    as: 'rows',
    sort: '-openedAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'returns-center/home/return-request',
    whenEmpty: 'say',
  }),
  'home/awaiting-decision': preset('records/explorer/record-list', {
    kind: 'claim',
    title: 'Awaiting a decision',
    empty: 'Everything is decided',
    as: 'rows',
    sort: 'answerBy',
    filters: [{ name: 'status', value: 'escalated' }],
    link: 'returns-center/home/return-request',
    whenEmpty: 'say',
  }),
  'home/refund-backlog': preset('records/explorer/record-breakdown', {
    kind: 'claim',
    title: 'Refund backlog',
    empty: 'No refunds wait',
    by: 'status',
    sum: 'amount',
    partLabel: 'State',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'policies/exceptions-made': () =>
    import('@marketplace/returns-center/policies/widget-exceptions-made').then(
      (m) => m.ExceptionsMadeWidget,
    ),
  'policies/window-length': () =>
    import('@marketplace/returns-center/policies/widget-window-length').then(
      (m) => m.WindowLengthWidget,
    ),
  'policies/policy-gaps': preset('records/explorer/record-list', {
    kind: 'category',
    title: 'Categories without a policy',
    empty: 'Every category is covered',
    as: 'table',
    sort: 'name',
    filters: [{ name: 'status', value: 'hidden' }],
    link: 'discovery/categories/category',
    whenEmpty: 'say',
  }),
  'reasons/top-reason': () =>
    import('@marketplace/returns-center/reasons/widget-top-reason').then(
      (m) => m.TopReasonWidget,
    ),
  'reasons/rising-reason': () =>
    import('@marketplace/returns-center/reasons/widget-rising-reason').then(
      (m) => m.RisingReasonWidget,
    ),
  'reasons/product-hotspots': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Product hotspots',
    empty: 'No product stands out',
    as: 'grid',
    sort: 'completeness',
    filters: [{ name: 'status', value: 'review' }],
    whenEmpty: 'say',
  }),
  'labels/labels-this-week': () =>
    import('@marketplace/returns-center/labels/widget-labels-this-week').then(
      (m) => m.LabelsThisWeekWidget,
    ),
  'labels/cost-per-return': () =>
    import('@marketplace/returns-center/labels/widget-cost-per-return').then(
      (m) => m.CostPerReturnWidget,
    ),
  'labels/unused-spend': preset('records/explorer/record-breakdown', {
    kind: 'shipment',
    title: 'Spend by state',
    empty: 'No label was bought',
    by: 'status',
    sum: 'cost',
    partLabel: 'State',
    valueLabel: 'Cost',
    whenEmpty: 'say',
  }),
  'receiving/arriving-today': () =>
    import('@marketplace/returns-center/receiving/widget-arriving-today').then(
      (m) => m.ArrivingTodayWidget,
    ),
  'receiving/unmatched-parcels': preset('records/explorer/record-list', {
    kind: 'shipment',
    title: 'Unmatched parcels',
    empty: 'Every parcel is matched',
    as: 'table',
    sort: '-sentAt',
    filters: [{ name: 'status', value: 'lost' }],
    link: 'returns-center/receiving/inbound-return',
    whenEmpty: 'say',
  }),
  'receiving/dock-queue': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Dock queue',
    empty: 'The dock is clear',
    as: 'rows',
    sort: 'createdAt',
    filters: [{ name: 'status', value: 'open' }],
    whenEmpty: 'say',
  }),
  'inspection/to-inspect': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'To inspect',
    empty: 'Nothing to inspect',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'returns-center/inspection/inspection-result',
    whenEmpty: 'say',
  }),
  'inspection/disposal-share': () =>
    import('@marketplace/returns-center/inspection/widget-disposal-share').then(
      (m) => m.DisposalShareWidget,
    ),
  'inspection/inspector-pace': () =>
    import('@marketplace/returns-center/inspection/widget-inspector-pace').then(
      (m) => m.InspectorPaceWidget,
    ),
  'refund-decisions/refunds-waiting': preset('records/explorer/record-list', {
    kind: 'payment',
    title: 'Refunds waiting',
    empty: 'No refund is waiting',
    as: 'rows',
    sort: 'createdAt',
    filters: [{ name: 'status', value: 'disputed' }],
    whenEmpty: 'say',
  }),
  'refund-decisions/auto-refund-share': () =>
    import(
      '@marketplace/returns-center/refund-decisions/widget-auto-refund-share'
    ).then((m) => m.AutoRefundShareWidget),
  'refund-decisions/large-refunds': preset('records/explorer/record-list', {
    kind: 'payment',
    title: 'Large refunds',
    empty: 'No large refunds',
    as: 'table',
    sort: '-amount',
    filters: [{ name: 'status', value: 'partly-refunded' }],
    whenEmpty: 'say',
  }),
  'exchanges/kept-revenue': preset('records/explorer/record-breakdown', {
    kind: 'order',
    title: 'Revenue that stayed',
    empty: 'No exchanges yet',
    by: 'status',
    sum: 'total',
    partLabel: 'State',
    valueLabel: 'Value',
    whenEmpty: 'say',
  }),
  'exchanges/popular-swaps': () =>
    import('@marketplace/returns-center/exchanges/widget-popular-swaps').then(
      (m) => m.PopularSwapsWidget,
    ),
  'exchanges/stock-for-swaps': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Stock for swaps',
    empty: 'No stock for swaps',
    as: 'carousel',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'approved' }],
    whenEmpty: 'say',
  }),
  'disposition/recovery-rate': () =>
    import('@marketplace/returns-center/disposition/widget-recovery-rate').then(
      (m) => m.RecoveryRateWidget,
    ),
  'disposition/lots-waiting': () =>
    import('@marketplace/returns-center/disposition/widget-lots-waiting').then(
      (m) => m.LotsWaitingWidget,
    ),
  'disposition/write-off-total': preset('records/explorer/record-breakdown', {
    kind: 'stock-item',
    title: 'Written off',
    empty: 'Nothing was written off',
    by: 'status',
    sum: 'unitCost',
    partLabel: 'State',
    valueLabel: 'Value',
    whenEmpty: 'say',
  }),
  'vendor-returns/credits-due': preset('records/explorer/record-list', {
    kind: 'supplier',
    title: 'Credits due',
    empty: 'No credit is due',
    as: 'table',
    sort: '-paymentDays',
    filters: [{ name: 'status', value: 'approved' }],
    link: 'returns-center/vendor-returns/vendor-return',
    whenEmpty: 'say',
  }),
  'vendor-returns/vendor-disputes': preset('records/explorer/record-list', {
    kind: 'supplier',
    title: 'Disputed suppliers',
    empty: 'No disputes',
    as: 'grid',
    sort: 'name',
    filters: [{ name: 'status', value: 'paused' }],
    link: 'returns-center/vendor-returns/vendor-return',
    whenEmpty: 'say',
  }),
  'vendor-returns/aging-returns': preset('records/explorer/record-list', {
    kind: 'shipment',
    title: 'Aging returns',
    empty: 'No return is aging',
    as: 'rows',
    sort: 'sentAt',
    filters: [{ name: 'status', value: 'delayed' }],
    whenEmpty: 'say',
  }),
  'abuse-screening/high-risk-today': preset('records/explorer/record-list', {
    kind: 'abuse-report',
    title: 'High risk',
    empty: 'No high risk today',
    as: 'rows',
    sort: '-reportedAt',
    filters: [{ name: 'status', value: 'open' }],
    whenEmpty: 'say',
  }),
  'abuse-screening/pattern-alerts': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'abuse-report',
      title: 'Patterns',
      empty: 'No alerts',
      by: 'reason',
      partLabel: 'Pattern',
      valueLabel: 'Alerts',
      whenEmpty: 'say',
    },
  ),
  'abuse-screening/blocked-returns': () =>
    import(
      '@marketplace/returns-center/abuse-screening/widget-blocked-returns'
    ).then((m) => m.BlockedReturnsWidget),
  'drop-off/nearest-drop-off': preset('records/explorer/record-list', {
    kind: 'address',
    title: 'Drop-off places',
    empty: 'No places to drop off',
    as: 'rows',
    sort: 'city',
    filters: [],
    whenEmpty: 'say',
  }),
  'drop-off/bins-full': () =>
    import('@marketplace/returns-center/drop-off/widget-bins-full').then(
      (m) => m.BinsFullWidget,
    ),
  'drop-off/next-collection': () =>
    import('@marketplace/returns-center/drop-off/widget-next-collection').then(
      (m) => m.NextCollectionWidget,
    ),
};
