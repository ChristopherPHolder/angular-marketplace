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
  'claims/claim-status': () =>
    import('@marketplace/orders/claims/widget-claim-status').then(
      (m) => m.ClaimStatusWidget,
    ),
};
