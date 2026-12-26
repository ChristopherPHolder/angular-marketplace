// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'overview/waiting-for-you': () =>
    import('@marketplace/orders/overview/widget-waiting-for-you').then(
      (m) => m.WaitingForYouWidget,
    ),
  'overview/spending-summary': () =>
    import('@marketplace/orders/overview/widget-spending-summary').then(
      (m) => m.SpendingSummaryWidget,
    ),
  'protection/protection-badge': () =>
    import('@marketplace/orders/protection/widget-protection-badge').then(
      (m) => m.ProtectionBadgeWidget,
    ),
  'history/latest-order': () =>
    import('@marketplace/orders/history/widget-latest-order').then(
      (m) => m.LatestOrderWidget,
    ),
  'history/buy-again': () =>
    import('@marketplace/orders/history/widget-buy-again').then(
      (m) => m.BuyAgainWidget,
    ),
  'delivery/delivery-estimate': () =>
    import('@marketplace/orders/delivery/widget-delivery-estimate').then(
      (m) => m.DeliveryEstimateWidget,
    ),
  'delivery/pickup-points': () =>
    import('@marketplace/orders/delivery/widget-pickup-points').then(
      (m) => m.PickupPointsWidget,
    ),
  'returns/return-eligibility': () =>
    import('@marketplace/orders/returns/widget-return-eligibility').then(
      (m) => m.ReturnEligibilityWidget,
    ),
  'refunds/refund-status': () =>
    import('@marketplace/orders/refunds/widget-refund-status').then(
      (m) => m.RefundStatusWidget,
    ),
  'claims/claim-status': () =>
    import('@marketplace/orders/claims/widget-claim-status').then(
      (m) => m.ClaimStatusWidget,
    ),
  'cancellations/cancel-button': () =>
    import('@marketplace/orders/cancellations/widget-cancel-button').then(
      (m) => m.CancelButtonWidget,
    ),
  'handover/handover-status': () =>
    import('@marketplace/orders/handover/widget-handover-status').then(
      (m) => m.HandoverStatusWidget,
    ),
  'warranties/warranty-status': () =>
    import('@marketplace/orders/warranties/widget-warranty-status').then(
      (m) => m.WarrantyStatusWidget,
    ),
};
