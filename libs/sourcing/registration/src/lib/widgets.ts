// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/events-closing-soon': () =>
    import('@marketplace/sourcing/home/widget-events-closing-soon').then(
      (m) => m.EventsClosingSoonWidget,
    ),
  'home/unanswered-suppliers': preset('records/explorer/record-list', {
    kind: 'supplier',
    title: 'Suppliers yet to answer',
    empty: 'Every supplier has answered',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'proposed' }],
    whenEmpty: 'say',
  }),
  'home/my-events': () =>
    import('@marketplace/sourcing/home/widget-my-events').then(
      (m) => m.MyEventsWidget,
    ),
  'requests-for-information/answers-pending': preset(
    'records/explorer/record-list',
    {
      kind: 'form',
      title: 'Waiting for answers',
      empty: 'No questionnaire is open',
      as: 'table',
      sort: 'closesAt',
      filters: [{ name: 'status', value: 'open' }],
      link: 'sourcing/requests-for-information/information-request',
      whenEmpty: 'say',
    },
  ),
  'requests-for-information/top-respondents': () =>
    import(
      '@marketplace/sourcing/requests-for-information/widget-top-respondents'
    ).then((m) => m.TopRespondentsWidget),
  'requests-for-information/closing-date': () =>
    import(
      '@marketplace/sourcing/requests-for-information/widget-closing-date'
    ).then((m) => m.ClosingDateWidget),
  'requests-for-proposal/weighted-ranking': () =>
    import(
      '@marketplace/sourcing/requests-for-proposal/widget-weighted-ranking'
    ).then((m) => m.WeightedRankingWidget),
  'requests-for-proposal/evaluator-progress': () =>
    import(
      '@marketplace/sourcing/requests-for-proposal/widget-evaluator-progress'
    ).then((m) => m.EvaluatorProgressWidget),
  'requests-for-proposal/clarification-queue': preset(
    'records/explorer/record-list',
    {
      kind: 'quote',
      title: 'Questions to clear',
      empty: 'Nothing needs clearing',
      as: 'rows',
      sort: 'createdAt',
      filters: [{ name: 'status', value: 'requested' }],
      link: 'sourcing/requests-for-proposal/proposal-request',
      whenEmpty: 'say',
    },
  ),
  'reverse-auctions/live-lowest-bid': preset('records/explorer/record-list', {
    kind: 'bid',
    title: 'Lowest bids so far',
    empty: 'No bid was made yet',
    as: 'table',
    count: 5,
    sort: 'amount',
    filters: [{ name: 'status', value: 'leading' }],
    whenEmpty: 'say',
  }),
  'reverse-auctions/auction-clock': () =>
    import('@marketplace/sourcing/reverse-auctions/widget-auction-clock').then(
      (m) => m.AuctionClockWidget,
    ),
  'reverse-auctions/participants-online': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'bid',
      title: 'Bids by state',
      empty: 'Nobody has bid yet',
      by: 'status',
      partLabel: 'State',
      valueLabel: 'Bids',
      whenEmpty: 'say',
    },
  ),
  'supplier-discovery/new-candidates': preset('records/explorer/record-list', {
    kind: 'supplier',
    title: 'New candidates',
    empty: 'No new candidate',
    as: 'grid',
    count: 6,
    sort: '-since',
    filters: [{ name: 'status', value: 'proposed' }],
    link: 'sourcing/supplier-discovery/supplier-candidate',
    whenEmpty: 'say',
  }),
  'supplier-discovery/shortlist-size': () =>
    import(
      '@marketplace/sourcing/supplier-discovery/widget-shortlist-size'
    ).then((m) => m.ShortlistSizeWidget),
  'supplier-discovery/regional-spread': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'supplier',
      title: 'Where suppliers are',
      empty: 'No supplier is known yet',
      by: 'country',
      partLabel: 'Country',
      valueLabel: 'Suppliers',
      whenEmpty: 'say',
    },
  ),
  'qualification/expiring-certificates': preset(
    'records/explorer/record-list',
    {
      kind: 'certificate',
      title: 'Certificates that expire',
      empty: 'No certificate expires soon',
      as: 'rows',
      sort: 'expiresAt',
      filters: [{ name: 'status', value: 'valid' }],
      whenEmpty: 'say',
    },
  ),
  'qualification/files-to-review': preset('records/explorer/record-list', {
    kind: 'certificate',
    title: 'Files to review',
    empty: 'Every file is reviewed',
    as: 'table',
    sort: 'issuedAt',
    filters: [{ name: 'status', value: 'pending' }],
    whenEmpty: 'say',
  }),
  'qualification/approved-share': () =>
    import('@marketplace/sourcing/qualification/widget-approved-share').then(
      (m) => m.ApprovedShareWidget,
    ),
  'scorecards/lowest-scores': preset('records/explorer/record-list', {
    kind: 'supplier',
    title: 'Lowest scores',
    empty: 'No supplier has delivered yet',
    as: 'table',
    count: 5,
    sort: 'onTime',
    filters: [{ name: 'status', value: 'approved' }],
    link: 'sourcing/scorecards/supplier-scorecard',
    whenEmpty: 'say',
  }),
  'scorecards/score-movement': preset('records/explorer/record-breakdown', {
    kind: 'metric',
    title: 'Scores by measure',
    empty: 'Nothing is measured yet',
    by: 'label',
    sum: 'value',
    partLabel: 'Measure',
    valueLabel: 'Value',
    whenEmpty: 'say',
  }),
  'scorecards/reviews-due': () =>
    import('@marketplace/sourcing/scorecards/widget-reviews-due').then(
      (m) => m.ReviewsDueWidget,
    ),
  'awards/awaiting-sign-off': preset('records/explorer/record-list', {
    kind: 'contract',
    title: 'Waiting for signature',
    empty: 'Nothing waits for a signature',
    as: 'rows',
    sort: 'startsAt',
    filters: [{ name: 'status', value: 'review' }],
    whenEmpty: 'say',
  }),
  'awards/awarded-value': () =>
    import('@marketplace/sourcing/awards/widget-awarded-value').then(
      (m) => m.AwardedValueWidget,
    ),
  'awards/unsuccessful-bidders': preset('records/explorer/record-list', {
    kind: 'quote',
    title: 'Offers that were turned down',
    empty: 'Nobody was turned down',
    as: 'rows',
    sort: '-createdAt',
    filters: [{ name: 'status', value: 'declined' }],
    link: 'sourcing/awards/award-decision',
    whenEmpty: 'say',
  }),
  'category-plans/plans-due': () =>
    import('@marketplace/sourcing/category-plans/widget-plans-due').then(
      (m) => m.PlansDueWidget,
    ),
  'category-plans/category-spend': preset('records/explorer/record-breakdown', {
    kind: 'category',
    title: 'Listings by category',
    empty: 'There are no categories yet',
    by: 'name',
    sum: 'listings',
    partLabel: 'Category',
    valueLabel: 'Offers',
    whenEmpty: 'say',
  }),
  'category-plans/supplier-concentration': () =>
    import(
      '@marketplace/sourcing/category-plans/widget-supplier-concentration'
    ).then((m) => m.SupplierConcentrationWidget),
  'supplier-portal/unconfirmed-orders': preset('records/explorer/record-list', {
    kind: 'purchase-order',
    title: 'Orders to confirm',
    empty: 'Every order is confirmed',
    as: 'rows',
    sort: 'createdAt',
    filters: [{ name: 'status', value: 'approved' }],
    link: 'sourcing/supplier-portal/buyer-order',
    whenEmpty: 'say',
  }),
  'supplier-portal/payment-status': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'purchase-order',
      title: 'Orders by state',
      empty: 'There are no orders',
      by: 'status',
      partLabel: 'State',
      valueLabel: 'Orders',
      whenEmpty: 'say',
    },
  ),
  'supplier-portal/document-requests': () =>
    import(
      '@marketplace/sourcing/supplier-portal/widget-document-requests'
    ).then((m) => m.DocumentRequestsWidget),
  'supplier-changes/risky-changes': () =>
    import('@marketplace/sourcing/supplier-changes/widget-risky-changes').then(
      (m) => m.RiskyChangesWidget,
    ),
  'supplier-changes/pending-verification': preset(
    'records/explorer/record-list',
    {
      kind: 'task',
      title: 'Changes to verify',
      empty: 'Nothing waits for a check',
      as: 'rows',
      sort: 'dueAt',
      filters: [{ name: 'status', value: 'open' }],
      link: 'sourcing/supplier-changes/change-request',
      whenEmpty: 'say',
    },
  ),
  'supplier-changes/turnaround-time': () =>
    import(
      '@marketplace/sourcing/supplier-changes/widget-turnaround-time'
    ).then((m) => m.TurnaroundTimeWidget),
  'spend-analysis/maverick-spend': () =>
    import('@marketplace/sourcing/spend-analysis/widget-maverick-spend').then(
      (m) => m.MaverickSpendWidget,
    ),
  'spend-analysis/top-suppliers': preset('records/explorer/record-list', {
    kind: 'supplier',
    title: 'Suppliers we rely on',
    empty: 'No supplier is approved',
    as: 'table',
    count: 10,
    sort: '-onTime',
    filters: [{ name: 'status', value: 'approved' }],
    whenEmpty: 'say',
  }),
  'spend-analysis/classified-share': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'metric',
      title: 'Measures by group',
      empty: 'Nothing is classified',
      by: 'group',
      partLabel: 'Group',
      valueLabel: 'Measures',
      whenEmpty: 'say',
    },
  ),
};
