// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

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
  'follow-ups/follow-ups-due': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Follow-ups due',
    empty: 'No follow-up is due',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'kind', value: 'follow-up' }],
    whenEmpty: 'say',
  }),
  'win-back/customers-at-risk': () =>
    import('@marketplace/customers/win-back/widget-customers-at-risk').then(
      (m) => m.CustomersAtRiskWidget,
    ),
  'key-accounts/key-account-health': preset('records/explorer/record-list', {
    kind: 'company',
    title: 'Key accounts',
    empty: 'There are no key accounts',
    as: 'rows',
    sort: '-since',
    filters: [],
    link: 'customers/key-accounts/key-account',
    whenEmpty: 'say',
  }),
  'goodwill/goodwill-this-month': () =>
    import('@marketplace/customers/goodwill/widget-goodwill-this-month').then(
      (m) => m.GoodwillThisMonthWidget,
    ),
};
