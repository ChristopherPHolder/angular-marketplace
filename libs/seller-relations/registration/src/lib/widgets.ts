// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/my-sellers': preset('records/explorer/record-list', {
    kind: 'seller',
    title: 'My sellers',
    empty: 'No sellers are yours yet',
    as: 'rows',
    sort: '-sales',
    filters: [{ name: 'status', value: 'active' }],
    link: 'seller-relations/home/seller-account-file',
    whenEmpty: 'say',
  }),
  'home/at-risk-sellers': preset('records/explorer/record-list', {
    kind: 'seller',
    title: 'At-risk sellers',
    empty: 'Nobody is at risk',
    as: 'grid',
    filters: [{ name: 'status', value: 'away' }],
    link: 'seller-relations/home/seller-account-file',
    whenEmpty: 'say',
  }),
  'home/new-this-month': preset('records/explorer/record-list', {
    kind: 'seller',
    title: 'New this month',
    empty: 'Nobody joined yet',
    as: 'carousel',
    sort: '-joinedAt',
    filters: [],
    link: 'seller-relations/home/seller-account-file',
    whenEmpty: 'say',
  }),
  'recruitment/response-rate': () =>
    import(
      '@marketplace/seller-relations/recruitment/widget-response-rate'
    ).then((m) => m.ResponseRateWidget),
  'recruitment/hot-prospects': preset('records/explorer/record-list', {
    kind: 'company',
    title: 'Hot prospects',
    empty: 'No prospects right now',
    as: 'grid',
    filters: [{ name: 'status', value: 'prospect' }],
    link: 'seller-relations/recruitment/seller-prospect',
    whenEmpty: 'say',
  }),
  'recruitment/category-gaps': () =>
    import(
      '@marketplace/seller-relations/recruitment/widget-category-gaps'
    ).then((m) => m.CategoryGapsWidget),
  'onboarding-program/stuck-sellers': preset('records/explorer/record-list', {
    kind: 'seller',
    title: 'Stuck sellers',
    empty: 'Nobody is stuck',
    as: 'grid',
    filters: [{ name: 'status', value: 'pending' }],
    link: 'seller-relations/onboarding-program/onboarding-file',
    whenEmpty: 'say',
  }),
  'onboarding-program/days-to-first-sale': () =>
    import(
      '@marketplace/seller-relations/onboarding-program/widget-days-to-first-sale'
    ).then((m) => m.DaysToFirstSaleWidget),
  'onboarding-program/steps-failing': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Steps failing',
    empty: 'No step is failing',
    as: 'table',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'waiting' }],
    whenEmpty: 'say',
  }),
  'applications-review/awaiting-review': preset(
    'records/explorer/record-list',
    {
      kind: 'seller',
      title: 'Awaiting review',
      empty: 'No application is waiting',
      as: 'rows',
      filters: [{ name: 'status', value: 'pending' }],
      link: 'listing/sellers',
      whenEmpty: 'say',
    },
  ),
  'applications-review/approval-rate': () =>
    import(
      '@marketplace/seller-relations/applications-review/widget-approval-rate'
    ).then((m) => m.ApprovalRateWidget),
  'applications-review/missing-answers': () =>
    import(
      '@marketplace/seller-relations/applications-review/widget-missing-answers'
    ).then((m) => m.MissingAnswersWidget),
  'account-reviews/reviews-due': preset('records/explorer/record-list', {
    kind: 'report',
    title: 'Reviews due',
    empty: 'No review is due',
    as: 'table',
    sort: 'lastRunAt',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'seller-relations/account-reviews/business-review',
    whenEmpty: 'say',
  }),
  'account-reviews/open-actions': preset('records/explorer/record-list', {
    kind: 'report',
    title: 'Open actions',
    empty: 'No review has actions',
    as: 'table',
    sort: '-lastRunAt',
    filters: [{ name: 'status', value: 'published' }],
    link: 'seller-relations/account-reviews/business-review',
    whenEmpty: 'say',
  }),
  'account-reviews/growth-versus-plan': () =>
    import(
      '@marketplace/seller-relations/account-reviews/widget-growth-versus-plan'
    ).then((m) => m.GrowthVersusPlanWidget),
  'assortment-gaps/unmet-searches': () =>
    import(
      '@marketplace/seller-relations/assortment-gaps/widget-unmet-searches'
    ).then((m) => m.UnmetSearchesWidget),
  'assortment-gaps/biggest-gap': preset('records/explorer/record-list', {
    kind: 'category',
    title: 'Biggest gaps',
    empty: 'No gaps found',
    as: 'grid',
    sort: 'listings',
    filters: [],
    link: 'seller-relations/assortment-gaps/assortment-gap',
    whenEmpty: 'say',
  }),
  'assortment-gaps/gaps-closed': () =>
    import(
      '@marketplace/seller-relations/assortment-gaps/widget-gaps-closed'
    ).then((m) => m.GapsClosedWidget),
  'announcements-desk/unread-bulletins': () =>
    import(
      '@marketplace/seller-relations/announcements-desk/widget-unread-bulletins'
    ).then((m) => m.UnreadBulletinsWidget),
  'announcements-desk/next-send': preset('records/explorer/record-list', {
    kind: 'message-template',
    title: 'Next to send',
    empty: 'Nothing is waiting to go out',
    as: 'rows',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'review' }],
    link: 'seller-relations/announcements-desk/seller-bulletin',
    whenEmpty: 'say',
  }),
  'announcements-desk/feedback-received': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'message-template',
      title: 'Messages by channel',
      empty: 'Nothing was sent yet',
      by: 'channel',
      sum: 'sent',
      partLabel: 'Channel',
      valueLabel: 'Sent',
      whenEmpty: 'say',
    },
  ),
  'seller-tiers/promoted-sellers': preset('records/explorer/record-list', {
    kind: 'metric',
    title: 'Promotions',
    empty: 'No figure yet',
    as: 'grid',
    filters: [],
    whenEmpty: 'say',
  }),
  'seller-tiers/about-to-drop': () =>
    import(
      '@marketplace/seller-relations/seller-tiers/widget-about-to-drop'
    ).then((m) => m.AboutToDropWidget),
  'seller-tiers/benefit-cost': preset('records/explorer/record-breakdown', {
    kind: 'plan',
    title: 'Benefit cost',
    empty: 'There are no tiers',
    by: 'name',
    sum: 'price',
    partLabel: 'Tier',
    valueLabel: 'Cost',
    whenEmpty: 'say',
  }),
  'interventions/follow-ups-due': preset('records/explorer/record-list', {
    kind: 'case',
    title: 'Follow-ups due',
    empty: 'No follow-up is due',
    as: 'table',
    sort: 'answerBy',
    filters: [{ name: 'status', value: 'waiting' }],
    link: 'seller-relations/interventions/seller-warning',
    whenEmpty: 'say',
  }),
  'interventions/improved-sellers': () =>
    import(
      '@marketplace/seller-relations/interventions/widget-improved-sellers'
    ).then((m) => m.ImprovedSellersWidget),
  'interventions/repeat-warnings': preset('records/explorer/record-breakdown', {
    kind: 'case',
    title: 'Repeat warnings',
    empty: 'Nobody was warned',
    by: 'openedByName',
    partLabel: 'Seller',
    valueLabel: 'Warnings',
    whenEmpty: 'say',
  }),
  'seller-surveys/sentiment-score': () =>
    import(
      '@marketplace/seller-relations/seller-surveys/widget-sentiment-score'
    ).then((m) => m.SentimentScoreWidget),
  'seller-surveys/top-requests': () =>
    import(
      '@marketplace/seller-relations/seller-surveys/widget-top-requests'
    ).then((m) => m.TopRequestsWidget),
  'seller-surveys/ideas-planned': () =>
    import(
      '@marketplace/seller-relations/seller-surveys/widget-ideas-planned'
    ).then((m) => m.IdeasPlannedWidget),
  'managed-services/popular-services': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'quote',
      title: 'Popular services',
      empty: 'No service was asked for',
      by: 'kind',
      partLabel: 'Service',
      valueLabel: 'Requests',
      whenEmpty: 'say',
    },
  ),
  'managed-services/provider-ratings': preset('records/explorer/record-list', {
    kind: 'partner',
    title: 'Providers',
    empty: 'No provider yet',
    as: 'grid',
    sort: '-orders',
    filters: [],
    link: 'seller-relations/managed-services/seller-service-provider',
    whenEmpty: 'say',
  }),
  'managed-services/requests-waiting': preset('records/explorer/record-list', {
    kind: 'quote',
    title: 'Requests waiting',
    empty: 'No request is waiting',
    as: 'table',
    sort: 'createdAt',
    filters: [{ name: 'status', value: 'requested' }],
    whenEmpty: 'say',
  }),
  'expansion/ready-sellers': () =>
    import('@marketplace/seller-relations/expansion/widget-ready-sellers').then(
      (m) => m.ReadySellersWidget,
    ),
  'expansion/blocked-expansions': preset('records/explorer/record-list', {
    kind: 'market',
    title: 'Markets not open',
    empty: 'Every market is open',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'seller-relations/expansion/expansion-case',
    whenEmpty: 'say',
  }),
  'expansion/new-revenue': () =>
    import('@marketplace/seller-relations/expansion/widget-new-revenue').then(
      (m) => m.NewRevenueWidget,
    ),
};
