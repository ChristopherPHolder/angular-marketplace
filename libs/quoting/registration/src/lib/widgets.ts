// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/quotes-expiring': () =>
    import('@marketplace/quoting/home/widget-quotes-expiring').then(
      (m) => m.QuotesExpiringWidget,
    ),
  'home/my-quotes': preset('records/explorer/record-list', {
    kind: 'quote',
    title: 'My quotes',
    empty: 'You made no quote yet',
    as: 'rows',
    count: 5,
    sort: '-createdAt',
    filters: [],
    mine: 'customerId',
    link: 'quoting/home/quote-file',
    whenEmpty: 'say',
  }),
  'home/win-rate': () =>
    import('@marketplace/quoting/home/widget-win-rate').then(
      (m) => m.WinRateWidget,
    ),
  'configurator/configuration-check': () =>
    import('@marketplace/quoting/configurator/widget-configuration-check').then(
      (m) => m.ConfigurationCheckWidget,
    ),
  'configurator/popular-options': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Popular components',
    empty: 'No item is approved',
    as: 'grid',
    count: 4,
    sort: 'name',
    filters: [{ name: 'status', value: 'approved' }],
    link: 'quoting/configurator/configurable-offer',
    whenEmpty: 'say',
  }),
  'configurator/broken-rules': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Rules to fix',
    empty: 'Every rule is live',
    as: 'table',
    sort: 'priority',
    filters: [{ name: 'status', value: 'draft' }],
    whenEmpty: 'say',
  }),
  'templates/default-template': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Standard templates',
    empty: 'No template is final',
    as: 'rows',
    count: 2,
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'final' }],
    link: 'quoting/templates/quote-template',
    whenEmpty: 'say',
  }),
  'templates/outdated-clauses': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Templates to review',
    empty: 'No template is out of date',
    as: 'rows',
    sort: 'updatedAt',
    filters: [{ name: 'status', value: 'final' }],
    link: 'quoting/templates/quote-template',
    whenEmpty: 'say',
  }),
  'templates/top-templates': () =>
    import('@marketplace/quoting/templates/widget-top-templates').then(
      (m) => m.TopTemplatesWidget,
    ),
  'negotiations/awaiting-our-reply': preset('records/explorer/record-list', {
    kind: 'conversation',
    title: 'Waiting for our reply',
    empty: 'No one waits for a reply',
    as: 'rows',
    sort: 'lastMessageAt',
    filters: [{ name: 'status', value: 'open' }],
    whenEmpty: 'say',
  }),
  'negotiations/discount-asked': () =>
    import('@marketplace/quoting/negotiations/widget-discount-asked').then(
      (m) => m.DiscountAskedWidget,
    ),
  'negotiations/deal-temperature': preset('records/explorer/record-breakdown', {
    kind: 'quote',
    title: 'Where the deals stand',
    empty: 'There are no deals',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Deals',
    whenEmpty: 'say',
  }),
  'deal-desk/deals-waiting': preset('records/explorer/record-list', {
    kind: 'quote',
    title: 'Deals to check',
    empty: 'No deal waits',
    as: 'table',
    sort: 'createdAt',
    filters: [{ name: 'status', value: 'requested' }],
    link: 'quoting/deal-desk/deal-request',
    whenEmpty: 'say',
  }),
  'deal-desk/approval-time': () =>
    import('@marketplace/quoting/deal-desk/widget-approval-time').then(
      (m) => m.ApprovalTimeWidget,
    ),
  'deal-desk/largest-deals': preset('records/explorer/record-list', {
    kind: 'quote',
    title: 'Largest deals',
    empty: 'No large deal is open',
    as: 'rows',
    count: 5,
    sort: '-total',
    filters: [{ name: 'status', value: 'offered' }],
    link: 'quoting/deal-desk/deal-request',
    whenEmpty: 'say',
  }),
  'bundles/best-bundle': preset('records/explorer/record-list', {
    kind: 'price-list',
    title: 'Best bundle offers',
    empty: 'No bundle is offered',
    as: 'grid',
    count: 3,
    sort: '-discount',
    filters: [{ name: 'status', value: 'active' }],
    whenEmpty: 'say',
  }),
  'bundles/bundle-savings': () =>
    import('@marketplace/quoting/bundles/widget-bundle-savings').then(
      (m) => m.BundleSavingsWidget,
    ),
  'bundles/missing-stock': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Parts still in review',
    empty: 'Every part can be sold',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'review' }],
    link: 'quoting/bundles/quote-bundle',
    whenEmpty: 'say',
  }),
  'opportunities/closing-this-month': preset('records/explorer/record-list', {
    kind: 'quote',
    title: 'Closing soon',
    empty: 'Nothing closes soon',
    as: 'rows',
    sort: 'validUntil',
    filters: [{ name: 'status', value: 'offered' }],
    whenEmpty: 'say',
  }),
  'opportunities/stalled-opportunities': preset(
    'records/explorer/record-list',
    {
      kind: 'company',
      title: 'Gone quiet',
      empty: 'No prospect is quiet',
      as: 'table',
      sort: 'since',
      filters: [{ name: 'status', value: 'prospect' }],
      link: 'quoting/opportunities/sales-opportunity',
      whenEmpty: 'say',
    },
  ),
  'opportunities/forecast-value': preset('records/explorer/record-breakdown', {
    kind: 'quote',
    title: 'Forecast by kind',
    empty: 'No offer is open',
    by: 'kind',
    sum: 'total',
    partLabel: 'Kind',
    valueLabel: 'Value',
    whenEmpty: 'say',
  }),
  'territories/my-territory': preset('records/explorer/record-list', {
    kind: 'company',
    title: 'My accounts',
    empty: 'No account is yours yet',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'active' }],
    mine: 'managerId',
    whenEmpty: 'say',
  }),
  'territories/coverage-gaps': () =>
    import('@marketplace/quoting/territories/widget-coverage-gaps').then(
      (m) => m.CoverageGapsWidget,
    ),
  'territories/account-count': preset('records/explorer/record-breakdown', {
    kind: 'company',
    title: 'Accounts by city',
    empty: 'There are no accounts',
    by: 'city',
    partLabel: 'City',
    valueLabel: 'Accounts',
    whenEmpty: 'say',
  }),
  'quotas/my-attainment': () =>
    import('@marketplace/quoting/quotas/widget-my-attainment').then(
      (m) => m.MyAttainmentWidget,
    ),
  'quotas/team-leaders': preset('records/explorer/record-list', {
    kind: 'goal',
    title: 'Furthest along',
    empty: 'No target is set',
    as: 'table',
    count: 5,
    sort: '-current',
    filters: [{ name: 'status', value: 'on-track' }],
    link: 'quoting/quotas/sales-quota',
    whenEmpty: 'say',
  }),
  'quotas/days-remaining': () =>
    import('@marketplace/quoting/quotas/widget-days-remaining').then(
      (m) => m.DaysRemainingWidget,
    ),
  'incentives/earned-so-far': () =>
    import('@marketplace/quoting/incentives/widget-earned-so-far').then(
      (m) => m.EarnedSoFarWidget,
    ),
  'incentives/next-threshold': () =>
    import('@marketplace/quoting/incentives/widget-next-threshold').then(
      (m) => m.NextThresholdWidget,
    ),
  'incentives/open-disputes': preset('records/explorer/record-list', {
    kind: 'payout',
    title: 'Held payments',
    empty: 'Nothing is disputed',
    as: 'rows',
    sort: '-createdAt',
    filters: [{ name: 'status', value: 'held' }],
    link: 'quoting/incentives/incentive-plan',
    whenEmpty: 'say',
  }),
  'renewals/renewals-at-risk': preset('records/explorer/record-list', {
    kind: 'contract',
    title: 'Renewals at risk',
    empty: 'No contract is at risk',
    as: 'table',
    sort: 'endsAt',
    filters: [{ name: 'status', value: 'signed' }],
    link: 'quoting/renewals/renewal-file',
    whenEmpty: 'say',
  }),
  'renewals/renewal-value': preset('records/explorer/record-breakdown', {
    kind: 'contract',
    title: 'Value by kind of contract',
    empty: 'No contract is signed',
    by: 'kind',
    sum: 'value',
    partLabel: 'Kind',
    valueLabel: 'Value',
    whenEmpty: 'say',
  }),
  'renewals/owner-workload': preset('records/explorer/record-breakdown', {
    kind: 'contract',
    title: 'Contracts by state',
    empty: 'There are no contracts',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Contracts',
    whenEmpty: 'say',
  }),
  'order-conversion/ready-to-convert': preset('records/explorer/record-list', {
    kind: 'quote',
    title: 'Ready to order',
    empty: 'Nothing is ready',
    as: 'rows',
    sort: '-createdAt',
    filters: [{ name: 'status', value: 'accepted' }],
    link: 'quoting/order-conversion/conversion-check',
    whenEmpty: 'say',
  }),
  'order-conversion/blocked-conversions': () =>
    import(
      '@marketplace/quoting/order-conversion/widget-blocked-conversions'
    ).then((m) => m.BlockedConversionsWidget),
  'order-conversion/converted-today': () =>
    import('@marketplace/quoting/order-conversion/widget-converted-today').then(
      (m) => m.ConvertedTodayWidget,
    ),
};
