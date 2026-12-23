// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'today/company-spending': () =>
    import('@marketplace/business/today/widget-company-spending').then(
      (m) => m.CompanySpendingWidget,
    ),
  'requisitions/my-purchase-requests': () =>
    import(
      '@marketplace/business/requisitions/widget-my-purchase-requests'
    ).then((m) => m.MyPurchaseRequestsWidget),
  'approvals/requests-to-approve': () =>
    import('@marketplace/business/approvals/widget-requests-to-approve').then(
      (m) => m.RequestsToApproveWidget,
    ),
  'team-budgets/budget-left': () =>
    import('@marketplace/business/team-budgets/widget-budget-left').then(
      (m) => m.BudgetLeftWidget,
    ),
  'order-lists/reorder-in-one-step': () =>
    import('@marketplace/business/order-lists/widget-reorder-in-one-step').then(
      (m) => m.ReorderInOneStepWidget,
    ),
  'quick-order/quick-order': () =>
    import('@marketplace/business/quick-order/widget-quick-order').then(
      (m) => m.QuickOrderWidget,
    ),
  'agreed-prices/your-price': () =>
    import('@marketplace/business/agreed-prices/widget-your-price').then(
      (m) => m.YourPriceWidget,
    ),
  'spending/spending-by-team': () =>
    import('@marketplace/business/spending/widget-spending-by-team').then(
      (m) => m.SpendingByTeamWidget,
    ),
};
