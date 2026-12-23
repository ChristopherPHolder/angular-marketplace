// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/health-score': () =>
    import('@marketplace/seller-success/home/widget-health-score').then(
      (m) => m.HealthScoreWidget,
    ),
  'home/next-best-action': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Do this next',
    empty: 'You are all set',
    as: 'rows',
    count: 1,
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'seller-success/home/seller-task',
    whenEmpty: 'say',
  }),
  'home/policy-news': () =>
    import('@marketplace/seller-success/home/widget-policy-news').then(
      (m) => m.PolicyNewsWidget,
    ),
  'account-health/standing': preset('records/explorer/record-breakdown', {
    kind: 'seller',
    title: 'Sellers by standing',
    empty: 'There are no sellers',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Sellers',
    whenEmpty: 'say',
  }),
  'account-health/metric-at-risk': preset('records/explorer/record-list', {
    kind: 'metric',
    title: 'Numbers to watch',
    empty: 'Every number is fine',
    as: 'table',
    count: 4,
    sort: 'value',
    filters: [],
    link: 'seller-success/account-health/health-issue',
    whenEmpty: 'say',
  }),
  'account-health/appeal-status': () =>
    import(
      '@marketplace/seller-success/account-health/widget-appeal-status'
    ).then((m) => m.AppealStatusWidget),
  'service-levels/ship-on-time': () =>
    import(
      '@marketplace/seller-success/service-levels/widget-ship-on-time'
    ).then((m) => m.ShipOnTimeWidget),
  'service-levels/response-time': () =>
    import(
      '@marketplace/seller-success/service-levels/widget-response-time'
    ).then((m) => m.ResponseTimeWidget),
  'service-levels/cancellation-rate': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'order',
      title: 'Orders by state',
      empty: 'No order yet',
      by: 'status',
      partLabel: 'State',
      valueLabel: 'Orders',
      whenEmpty: 'say',
    },
  ),
  'policy-center/unread-policies': preset('records/explorer/record-list', {
    kind: 'policy',
    title: 'Policies to read',
    empty: 'Nothing to read',
    as: 'rows',
    sort: 'title',
    filters: [{ name: 'status', value: 'published' }],
    link: 'seller-success/policy-center/selling-policy',
    whenEmpty: 'say',
  }),
  'policy-center/upcoming-changes': () =>
    import(
      '@marketplace/seller-success/policy-center/widget-upcoming-changes'
    ).then((m) => m.UpcomingChangesWidget),
  'policy-center/my-acknowledgements': () =>
    import(
      '@marketplace/seller-success/policy-center/widget-my-acknowledgements'
    ).then((m) => m.MyAcknowledgementsWidget),
  'verification/what-is-missing': () =>
    import(
      '@marketplace/seller-success/verification/widget-what-is-missing'
    ).then((m) => m.WhatIsMissingWidget),
  'verification/review-time': () =>
    import('@marketplace/seller-success/verification/widget-review-time').then(
      (m) => m.ReviewTimeWidget,
    ),
  'verification/payout-hold': preset('records/explorer/record-list', {
    kind: 'certificate',
    title: 'Documents holding payouts',
    empty: 'No payout is held',
    as: 'rows',
    sort: 'issuedAt',
    filters: [{ name: 'status', value: 'pending' }],
    link: 'seller-success/verification/verification-step',
    whenEmpty: 'say',
  }),
  'permits/open-categories': preset('records/explorer/record-list', {
    kind: 'category',
    title: 'Categories to sell in',
    empty: 'No category is open',
    as: 'grid',
    count: 8,
    sort: 'position',
    filters: [{ name: 'status', value: 'visible' }],
    link: 'discovery/categories/category',
    whenEmpty: 'say',
  }),
  'permits/permits-expiring': preset('records/explorer/record-list', {
    kind: 'certificate',
    title: 'Permits running out',
    empty: 'No permit runs out',
    as: 'rows',
    sort: 'expiresAt',
    filters: [{ name: 'status', value: 'valid' }],
    link: 'seller-success/permits/category-permit',
    whenEmpty: 'say',
  }),
  'permits/application-state': preset('records/explorer/record-breakdown', {
    kind: 'certificate',
    title: 'Applications by state',
    empty: 'You applied for nothing',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Applications',
    whenEmpty: 'say',
  }),
  'listing-quality/worst-listings': () =>
    import(
      '@marketplace/seller-success/listing-quality/widget-worst-listings'
    ).then((m) => m.WorstListingsWidget),
  'listing-quality/score-trend': preset('records/explorer/record-breakdown', {
    kind: 'metric',
    title: 'Quality by measure',
    empty: 'Nothing is measured',
    by: 'label',
    sum: 'value',
    partLabel: 'Measure',
    valueLabel: 'Value',
    whenEmpty: 'say',
  }),
  'listing-quality/quick-fixes': () =>
    import(
      '@marketplace/seller-success/listing-quality/widget-quick-fixes'
    ).then((m) => m.QuickFixesWidget),
  'growth-advisor/missed-sales': () =>
    import(
      '@marketplace/seller-success/growth-advisor/widget-missed-sales'
    ).then((m) => m.MissedSalesWidget),
  'growth-advisor/demand-near-you': () =>
    import(
      '@marketplace/seller-success/growth-advisor/widget-demand-near-you'
    ).then((m) => m.DemandNearYouWidget),
  'growth-advisor/price-advice': () =>
    import(
      '@marketplace/seller-success/growth-advisor/widget-price-advice'
    ).then((m) => m.PriceAdviceWidget),
  'academy/recommended-lesson': preset('records/explorer/record-list', {
    kind: 'course',
    title: 'Lessons for you',
    empty: 'There are no courses yet',
    as: 'grid',
    count: 3,
    sort: 'title',
    filters: [{ name: 'status', value: 'published' }],
    link: 'seller-success/academy/seller-lesson',
    whenEmpty: 'say',
  }),
  'academy/certificate-progress': () =>
    import(
      '@marketplace/seller-success/academy/widget-certificate-progress'
    ).then((m) => m.CertificateProgressWidget),
  'academy/next-webinar': preset('records/explorer/record-list', {
    kind: 'course',
    title: 'New in the academy',
    empty: 'No new course',
    as: 'rows',
    count: 2,
    sort: '-publishedAt',
    filters: [{ name: 'status', value: 'published' }],
    link: 'seller-success/academy/seller-lesson',
    whenEmpty: 'say',
  }),
  'holidays/shop-closed-soon': () =>
    import('@marketplace/seller-success/holidays/widget-shop-closed-soon').then(
      (m) => m.ShopClosedSoonWidget,
    ),
  'holidays/peak-dates': () =>
    import('@marketplace/seller-success/holidays/widget-peak-dates').then(
      (m) => m.PeakDatesWidget,
    ),
  'holidays/affected-orders': () =>
    import('@marketplace/seller-success/holidays/widget-affected-orders').then(
      (m) => m.AffectedOrdersWidget,
    ),
  'seller-support/open-cases': preset('records/explorer/record-list', {
    kind: 'case',
    title: 'Open cases',
    empty: 'You have no open case',
    as: 'table',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'seller-success/seller-support/my-support-case',
    whenEmpty: 'say',
  }),
  'seller-support/suggested-answers': () =>
    import(
      '@marketplace/seller-success/seller-support/widget-suggested-answers'
    ).then((m) => m.SuggestedAnswersWidget),
  'seller-support/callback-slot': () =>
    import(
      '@marketplace/seller-success/seller-support/widget-callback-slot'
    ).then((m) => m.CallbackSlotWidget),
  'fee-estimator/fee-preview': () =>
    import('@marketplace/seller-success/fee-estimator/widget-fee-preview').then(
      (m) => m.FeePreviewWidget,
    ),
  'fee-estimator/take-rate': preset('records/explorer/record-list', {
    kind: 'category',
    title: 'Fees by category',
    empty: 'No category is shown',
    as: 'table',
    count: 8,
    sort: '-listings',
    filters: [{ name: 'status', value: 'visible' }],
    link: 'seller-success/fee-estimator/fee-schedule',
    whenEmpty: 'say',
  }),
  'fee-estimator/upcoming-fee-changes': () =>
    import(
      '@marketplace/seller-success/fee-estimator/widget-upcoming-fee-changes'
    ).then((m) => m.UpcomingFeeChangesWidget),
};
