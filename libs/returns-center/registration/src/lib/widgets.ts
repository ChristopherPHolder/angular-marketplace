// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/returns-today': () =>
    import('@marketplace/returns-center/home/widget-returns-today').then(
      (m) => m.ReturnsTodayWidget,
    ),
  'home/awaiting-decision': () =>
    import('@marketplace/returns-center/home/widget-awaiting-decision').then(
      (m) => m.AwaitingDecisionWidget,
    ),
  'home/refund-backlog': () =>
    import('@marketplace/returns-center/home/widget-refund-backlog').then(
      (m) => m.RefundBacklogWidget,
    ),
  'policies/exceptions-made': () =>
    import('@marketplace/returns-center/policies/widget-exceptions-made').then(
      (m) => m.ExceptionsMadeWidget,
    ),
  'policies/window-length': () =>
    import('@marketplace/returns-center/policies/widget-window-length').then(
      (m) => m.WindowLengthWidget,
    ),
  'policies/policy-gaps': () =>
    import('@marketplace/returns-center/policies/widget-policy-gaps').then(
      (m) => m.PolicyGapsWidget,
    ),
  'reasons/top-reason': () =>
    import('@marketplace/returns-center/reasons/widget-top-reason').then(
      (m) => m.TopReasonWidget,
    ),
  'reasons/rising-reason': () =>
    import('@marketplace/returns-center/reasons/widget-rising-reason').then(
      (m) => m.RisingReasonWidget,
    ),
  'reasons/product-hotspots': () =>
    import('@marketplace/returns-center/reasons/widget-product-hotspots').then(
      (m) => m.ProductHotspotsWidget,
    ),
  'labels/labels-this-week': () =>
    import('@marketplace/returns-center/labels/widget-labels-this-week').then(
      (m) => m.LabelsThisWeekWidget,
    ),
  'labels/cost-per-return': () =>
    import('@marketplace/returns-center/labels/widget-cost-per-return').then(
      (m) => m.CostPerReturnWidget,
    ),
  'labels/unused-spend': () =>
    import('@marketplace/returns-center/labels/widget-unused-spend').then(
      (m) => m.UnusedSpendWidget,
    ),
  'receiving/arriving-today': () =>
    import('@marketplace/returns-center/receiving/widget-arriving-today').then(
      (m) => m.ArrivingTodayWidget,
    ),
  'receiving/unmatched-parcels': () =>
    import(
      '@marketplace/returns-center/receiving/widget-unmatched-parcels'
    ).then((m) => m.UnmatchedParcelsWidget),
  'receiving/dock-queue': () =>
    import('@marketplace/returns-center/receiving/widget-dock-queue').then(
      (m) => m.DockQueueWidget,
    ),
  'inspection/to-inspect': () =>
    import('@marketplace/returns-center/inspection/widget-to-inspect').then(
      (m) => m.ToInspectWidget,
    ),
  'inspection/disposal-share': () =>
    import('@marketplace/returns-center/inspection/widget-disposal-share').then(
      (m) => m.DisposalShareWidget,
    ),
  'inspection/inspector-pace': () =>
    import('@marketplace/returns-center/inspection/widget-inspector-pace').then(
      (m) => m.InspectorPaceWidget,
    ),
  'refund-decisions/refunds-waiting': () =>
    import(
      '@marketplace/returns-center/refund-decisions/widget-refunds-waiting'
    ).then((m) => m.RefundsWaitingWidget),
  'refund-decisions/auto-refund-share': () =>
    import(
      '@marketplace/returns-center/refund-decisions/widget-auto-refund-share'
    ).then((m) => m.AutoRefundShareWidget),
  'refund-decisions/large-refunds': () =>
    import(
      '@marketplace/returns-center/refund-decisions/widget-large-refunds'
    ).then((m) => m.LargeRefundsWidget),
  'exchanges/kept-revenue': () =>
    import('@marketplace/returns-center/exchanges/widget-kept-revenue').then(
      (m) => m.KeptRevenueWidget,
    ),
  'exchanges/popular-swaps': () =>
    import('@marketplace/returns-center/exchanges/widget-popular-swaps').then(
      (m) => m.PopularSwapsWidget,
    ),
  'exchanges/stock-for-swaps': () =>
    import('@marketplace/returns-center/exchanges/widget-stock-for-swaps').then(
      (m) => m.StockForSwapsWidget,
    ),
  'disposition/recovery-rate': () =>
    import('@marketplace/returns-center/disposition/widget-recovery-rate').then(
      (m) => m.RecoveryRateWidget,
    ),
  'disposition/lots-waiting': () =>
    import('@marketplace/returns-center/disposition/widget-lots-waiting').then(
      (m) => m.LotsWaitingWidget,
    ),
  'disposition/write-off-total': () =>
    import(
      '@marketplace/returns-center/disposition/widget-write-off-total'
    ).then((m) => m.WriteOffTotalWidget),
  'vendor-returns/credits-due': () =>
    import(
      '@marketplace/returns-center/vendor-returns/widget-credits-due'
    ).then((m) => m.CreditsDueWidget),
  'vendor-returns/vendor-disputes': () =>
    import(
      '@marketplace/returns-center/vendor-returns/widget-vendor-disputes'
    ).then((m) => m.VendorDisputesWidget),
  'vendor-returns/aging-returns': () =>
    import(
      '@marketplace/returns-center/vendor-returns/widget-aging-returns'
    ).then((m) => m.AgingReturnsWidget),
  'abuse-screening/high-risk-today': () =>
    import(
      '@marketplace/returns-center/abuse-screening/widget-high-risk-today'
    ).then((m) => m.HighRiskTodayWidget),
  'abuse-screening/pattern-alerts': () =>
    import(
      '@marketplace/returns-center/abuse-screening/widget-pattern-alerts'
    ).then((m) => m.PatternAlertsWidget),
  'abuse-screening/blocked-returns': () =>
    import(
      '@marketplace/returns-center/abuse-screening/widget-blocked-returns'
    ).then((m) => m.BlockedReturnsWidget),
  'drop-off/nearest-drop-off': () =>
    import('@marketplace/returns-center/drop-off/widget-nearest-drop-off').then(
      (m) => m.NearestDropOffWidget,
    ),
  'drop-off/bins-full': () =>
    import('@marketplace/returns-center/drop-off/widget-bins-full').then(
      (m) => m.BinsFullWidget,
    ),
  'drop-off/next-collection': () =>
    import('@marketplace/returns-center/drop-off/widget-next-collection').then(
      (m) => m.NextCollectionWidget,
    ),
};
