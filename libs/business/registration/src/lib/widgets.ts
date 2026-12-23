// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'today/company-spending': preset('records/explorer/record-breakdown', {
    kind: 'order',
    title: 'Company spending',
    empty: 'Nothing has been ordered yet',
    by: 'status',
    sum: 'total',
    partLabel: 'Orders',
    valueLabel: 'Spent',
    whenEmpty: 'say',
  }),
  'requisitions/my-purchase-requests': preset('records/explorer/record-list', {
    kind: 'requisition',
    title: 'My purchase requests',
    empty: 'You haven’t asked for anything yet',
    as: 'rows',
    count: 5,
    sort: '-createdAt',
    filters: [],
    mine: 'requesterId',
    link: 'business/requisitions/purchase-request',
    whenEmpty: 'say',
  }),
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
  'spending/spending-by-team': preset('records/explorer/record-breakdown', {
    kind: 'metric',
    title: 'Spending by team',
    empty: 'No team has spent anything yet',
    by: 'label',
    sum: 'value',
    partLabel: 'Team',
    valueLabel: 'Spent',
    whenEmpty: 'say',
  }),
};
