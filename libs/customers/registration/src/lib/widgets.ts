// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'today/new-customers': () =>
    import('@marketplace/customers/today/widget-new-customers').then(
      (m) => m.NewCustomersWidget,
    ),
  'timelines/customer-summary': () =>
    import('@marketplace/customers/timelines/widget-customer-summary').then(
      (m) => m.CustomerSummaryWidget,
    ),
  'segments/segment-size': () =>
    import('@marketplace/customers/segments/widget-segment-size').then(
      (m) => m.SegmentSizeWidget,
    ),
  'follow-ups/follow-ups-due': () =>
    import('@marketplace/customers/follow-ups/widget-follow-ups-due').then(
      (m) => m.FollowUpsDueWidget,
    ),
  'win-back/customers-at-risk': () =>
    import('@marketplace/customers/win-back/widget-customers-at-risk').then(
      (m) => m.CustomersAtRiskWidget,
    ),
  'key-accounts/key-account-health': () =>
    import(
      '@marketplace/customers/key-accounts/widget-key-account-health'
    ).then((m) => m.KeyAccountHealthWidget),
  'goodwill/goodwill-this-month': () =>
    import('@marketplace/customers/goodwill/widget-goodwill-this-month').then(
      (m) => m.GoodwillThisMonthWidget,
    ),
};
