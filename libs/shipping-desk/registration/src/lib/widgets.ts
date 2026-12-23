// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/in-transit': () =>
    import('@marketplace/shipping-desk/home/widget-in-transit').then(
      (m) => m.InTransitWidget,
    ),
  'home/delivery-problems': () =>
    import('@marketplace/shipping-desk/home/widget-delivery-problems').then(
      (m) => m.DeliveryProblemsWidget,
    ),
  'home/labels-to-print': () =>
    import('@marketplace/shipping-desk/home/widget-labels-to-print').then(
      (m) => m.LabelsToPrintWidget,
    ),
  'carriers/best-carrier': () =>
    import('@marketplace/shipping-desk/carriers/widget-best-carrier').then(
      (m) => m.BestCarrierWidget,
    ),
  'carriers/contract-end': () =>
    import('@marketplace/shipping-desk/carriers/widget-contract-end').then(
      (m) => m.ContractEndWidget,
    ),
  'carriers/service-outages': () =>
    import('@marketplace/shipping-desk/carriers/widget-service-outages').then(
      (m) => m.ServiceOutagesWidget,
    ),
  'rate-cards/cheapest-lane': () =>
    import('@marketplace/shipping-desk/rate-cards/widget-cheapest-lane').then(
      (m) => m.CheapestLaneWidget,
    ),
  'rate-cards/rate-increase': () =>
    import('@marketplace/shipping-desk/rate-cards/widget-rate-increase').then(
      (m) => m.RateIncreaseWidget,
    ),
  'rate-cards/surcharges': () =>
    import('@marketplace/shipping-desk/rate-cards/widget-surcharges').then(
      (m) => m.SurchargesWidget,
    ),
  'checkout-options/chosen-option': () =>
    import(
      '@marketplace/shipping-desk/checkout-options/widget-chosen-option'
    ).then((m) => m.ChosenOptionWidget),
  'checkout-options/promise-hit-rate': () =>
    import(
      '@marketplace/shipping-desk/checkout-options/widget-promise-hit-rate'
    ).then((m) => m.PromiseHitRateWidget),
  'checkout-options/free-shipping-gap': () =>
    import(
      '@marketplace/shipping-desk/checkout-options/widget-free-shipping-gap'
    ).then((m) => m.FreeShippingGapWidget),
  'zones/uncovered-regions': () =>
    import('@marketplace/shipping-desk/zones/widget-uncovered-regions').then(
      (m) => m.UncoveredRegionsWidget,
    ),
  'zones/zone-demand': () =>
    import('@marketplace/shipping-desk/zones/widget-zone-demand').then(
      (m) => m.ZoneDemandWidget,
    ),
  'zones/island-surcharges': () =>
    import('@marketplace/shipping-desk/zones/widget-island-surcharges').then(
      (m) => m.IslandSurchargesWidget,
    ),
  'packaging/void-space': () =>
    import('@marketplace/shipping-desk/packaging/widget-void-space').then(
      (m) => m.VoidSpaceWidget,
    ),
  'packaging/box-stock': () =>
    import('@marketplace/shipping-desk/packaging/widget-box-stock').then(
      (m) => m.BoxStockWidget,
    ),
  'packaging/dimension-gaps': () =>
    import('@marketplace/shipping-desk/packaging/widget-dimension-gaps').then(
      (m) => m.DimensionGapsWidget,
    ),
  'tracking/stuck-parcels': () =>
    import('@marketplace/shipping-desk/tracking/widget-stuck-parcels').then(
      (m) => m.StuckParcelsWidget,
    ),
  'tracking/message-opens': () =>
    import('@marketplace/shipping-desk/tracking/widget-message-opens').then(
      (m) => m.MessageOpensWidget,
    ),
  'tracking/exception-feed': () =>
    import('@marketplace/shipping-desk/tracking/widget-exception-feed').then(
      (m) => m.ExceptionFeedWidget,
    ),
  'carrier-claims/claim-deadline': () =>
    import(
      '@marketplace/shipping-desk/carrier-claims/widget-claim-deadline'
    ).then((m) => m.ClaimDeadlineWidget),
  'carrier-claims/recovered-money': () =>
    import(
      '@marketplace/shipping-desk/carrier-claims/widget-recovered-money'
    ).then((m) => m.RecoveredMoneyWidget),
  'carrier-claims/open-claims': () =>
    import('@marketplace/shipping-desk/carrier-claims/widget-open-claims').then(
      (m) => m.OpenClaimsWidget,
    ),
  'freight/awaiting-quotes': () =>
    import('@marketplace/shipping-desk/freight/widget-awaiting-quotes').then(
      (m) => m.AwaitingQuotesWidget,
    ),
  'freight/next-loading': () =>
    import('@marketplace/shipping-desk/freight/widget-next-loading').then(
      (m) => m.NextLoadingWidget,
    ),
  'freight/lane-cost': () =>
    import('@marketplace/shipping-desk/freight/widget-lane-cost').then(
      (m) => m.LaneCostWidget,
    ),
  'freight-audit/overcharges-found': () =>
    import(
      '@marketplace/shipping-desk/freight-audit/widget-overcharges-found'
    ).then((m) => m.OverchargesFoundWidget),
  'freight-audit/credits-pending': () =>
    import(
      '@marketplace/shipping-desk/freight-audit/widget-credits-pending'
    ).then((m) => m.CreditsPendingWidget),
  'freight-audit/audit-coverage': () =>
    import(
      '@marketplace/shipping-desk/freight-audit/widget-audit-coverage'
    ).then((m) => m.AuditCoverageWidget),
  'pickups/next-pickup': () =>
    import('@marketplace/shipping-desk/pickups/widget-next-pickup').then(
      (m) => m.NextPickupWidget,
    ),
  'pickups/parcels-staged': () =>
    import('@marketplace/shipping-desk/pickups/widget-parcels-staged').then(
      (m) => m.ParcelsStagedWidget,
    ),
  'pickups/missed-today': () =>
    import('@marketplace/shipping-desk/pickups/widget-missed-today').then(
      (m) => m.MissedTodayWidget,
    ),
  'customs-papers/held-at-border': () =>
    import(
      '@marketplace/shipping-desk/customs-papers/widget-held-at-border'
    ).then((m) => m.HeldAtBorderWidget),
  'customs-papers/missing-codes': () =>
    import(
      '@marketplace/shipping-desk/customs-papers/widget-missing-codes'
    ).then((m) => m.MissingCodesWidget),
  'customs-papers/duty-estimate': () =>
    import(
      '@marketplace/shipping-desk/customs-papers/widget-duty-estimate'
    ).then((m) => m.DutyEstimateWidget),
};
