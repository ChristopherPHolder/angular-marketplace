// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {
  'history/latest-order': () =>
    import('@marketplace/orders/history/widget-latest-order').then(
      (m) => m.LatestOrderWidget,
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
};
