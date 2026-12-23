// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/slots-empty': () =>
    import('@marketplace/merchandising/home/widget-slots-empty').then(
      (m) => m.SlotsEmptyWidget,
    ),
  'home/today-s-launches': () =>
    import('@marketplace/merchandising/home/widget-today-s-launches').then(
      (m) => m.TodaySLaunchesWidget,
    ),
  'home/underperformers': () =>
    import('@marketplace/merchandising/home/widget-underperformers').then(
      (m) => m.UnderperformersWidget,
    ),
  'category-curation/pinned-items': () =>
    import(
      '@marketplace/merchandising/category-curation/widget-pinned-items'
    ).then((m) => m.PinnedItemsWidget),
  'category-curation/dead-ends': preset('records/explorer/record-list', {
    kind: 'category',
    title: 'Dead ends',
    empty: 'No category is a dead end',
    as: 'table',
    sort: 'listings',
    filters: [{ name: 'status', value: 'visible' }],
    link: 'merchandising/category-curation/curated-category',
    whenEmpty: 'say',
  }),
  'category-curation/conversion-by-rank': () =>
    import(
      '@marketplace/merchandising/category-curation/widget-conversion-by-rank'
    ).then((m) => m.ConversionByRankWidget),
  'ranking-rules/active-boosts': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Boosts in force',
    empty: 'No boost is running',
    as: 'rows',
    sort: 'priority',
    filters: [{ name: 'status', value: 'live' }],
    link: 'merchandising/ranking-rules/ranking-rule',
    whenEmpty: 'say',
  }),
  'ranking-rules/clashing-rules': preset('records/explorer/record-breakdown', {
    kind: 'business-rule',
    title: 'Where rules meet',
    empty: 'No rules are written',
    by: 'area',
    partLabel: 'Area',
    valueLabel: 'Rules',
    whenEmpty: 'say',
  }),
  'ranking-rules/biggest-mover': () =>
    import(
      '@marketplace/merchandising/ranking-rules/widget-biggest-mover'
    ).then((m) => m.BiggestMoverWidget),
  'synonyms/no-results-today': () =>
    import('@marketplace/merchandising/synonyms/widget-no-results-today').then(
      (m) => m.NoResultsTodayWidget,
    ),
  'synonyms/new-terms': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'New word pairs',
    empty: 'No new terms are waiting',
    as: 'rows',
    sort: '-validFrom',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'merchandising/synonyms/synonym-group',
    whenEmpty: 'say',
  }),
  'synonyms/helpful-synonyms': () =>
    import('@marketplace/merchandising/synonyms/widget-helpful-synonyms').then(
      (m) => m.HelpfulSynonymsWidget,
    ),
  'collections-planning/going-live': () =>
    import(
      '@marketplace/merchandising/collections-planning/widget-going-live'
    ).then((m) => m.GoingLiveWidget),
  'collections-planning/thin-collections': preset(
    'records/explorer/record-list',
    {
      kind: 'collection',
      title: 'Thin collections',
      empty: 'Every collection is full enough',
      as: 'grid',
      sort: 'followers',
      filters: [{ name: 'status', value: 'draft' }],
      link: 'merchandising/collections-planning/planned-collection',
      whenEmpty: 'say',
    },
  ),
  'collections-planning/sold-out-share': () =>
    import(
      '@marketplace/merchandising/collections-planning/widget-sold-out-share'
    ).then((m) => m.SoldOutShareWidget),
  'assortment/range-health': preset('records/explorer/record-breakdown', {
    kind: 'item',
    title: 'Health of the range',
    empty: 'The range is empty',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Items',
    whenEmpty: 'say',
  }),
  'assortment/gaps': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Gaps in the data',
    empty: 'Nothing is missing',
    as: 'table',
    sort: 'completeness',
    filters: [{ name: 'status', value: 'review' }],
    whenEmpty: 'say',
  }),
  'assortment/long-tail': () =>
    import('@marketplace/merchandising/assortment/widget-long-tail').then(
      (m) => m.LongTailWidget,
    ),
  'visual/top-image': () =>
    import('@marketplace/merchandising/visual/widget-top-image').then(
      (m) => m.TopImageWidget,
    ),
  'visual/spots-missing': () =>
    import('@marketplace/merchandising/visual/widget-spots-missing').then(
      (m) => m.SpotsMissingWidget,
    ),
  'visual/fresh-looks': preset('records/explorer/record-list', {
    kind: 'collection',
    title: 'Fresh looks',
    empty: 'No lookbooks yet',
    as: 'carousel',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'published' }],
    link: 'merchandising/visual/lookbook',
    whenEmpty: 'say',
  }),
  'slots/unsold-slots': preset('records/explorer/record-list', {
    kind: 'promotion',
    title: 'Slots still free',
    empty: 'Every slot is sold',
    as: 'rows',
    sort: 'startsAt',
    filters: [{ name: 'status', value: 'planned' }],
    link: 'merchandising/slots/promotional-slot',
    whenEmpty: 'say',
  }),
  'slots/next-change': () =>
    import('@marketplace/merchandising/slots/widget-next-change').then(
      (m) => m.NextChangeWidget,
    ),
  'slots/yield-today': () =>
    import('@marketplace/merchandising/slots/widget-yield-today').then(
      (m) => m.YieldTodayWidget,
    ),
  'cross-sell/suggested-pairs': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Pairs to try',
    empty: 'No pairs are suggested',
    as: 'rows',
    sort: '-matches',
    filters: [{ name: 'status', value: 'testing' }],
    link: 'merchandising/cross-sell/product-pairing',
    whenEmpty: 'say',
  }),
  'cross-sell/attach-rate': () =>
    import('@marketplace/merchandising/cross-sell/widget-attach-rate').then(
      (m) => m.AttachRateWidget,
    ),
  'cross-sell/stale-pairs': () =>
    import('@marketplace/merchandising/cross-sell/widget-stale-pairs').then(
      (m) => m.StalePairsWidget,
    ),
  'labels-badges/over-badged': () =>
    import('@marketplace/merchandising/labels-badges/widget-over-badged').then(
      (m) => m.OverBadgedWidget,
    ),
  'labels-badges/expiring-badges': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Badges to renew',
    empty: 'No badge is running out',
    as: 'rows',
    sort: 'validFrom',
    filters: [{ name: 'status', value: 'live' }],
    link: 'merchandising/labels-badges/badge',
    whenEmpty: 'say',
  }),
  'labels-badges/click-uplift': () =>
    import('@marketplace/merchandising/labels-badges/widget-click-uplift').then(
      (m) => m.ClickUpliftWidget,
    ),
  'brand-stores/brand-visits': () =>
    import('@marketplace/merchandising/brand-stores/widget-brand-visits').then(
      (m) => m.BrandVisitsWidget,
    ),
  'brand-stores/followers-gained': () =>
    import(
      '@marketplace/merchandising/brand-stores/widget-followers-gained'
    ).then((m) => m.FollowersGainedWidget),
  'brand-stores/stale-stores': preset('records/explorer/record-list', {
    kind: 'company',
    title: 'Quiet brands',
    empty: 'Every brand is active',
    as: 'rows',
    sort: 'since',
    filters: [{ name: 'status', value: 'paused' }],
    link: 'merchandising/brand-stores/brand-store',
    whenEmpty: 'say',
  }),
  'launch-control/countdown': () =>
    import('@marketplace/merchandising/launch-control/widget-countdown').then(
      (m) => m.CountdownWidget,
    ),
  'launch-control/waiting-visitors': () =>
    import(
      '@marketplace/merchandising/launch-control/widget-waiting-visitors'
    ).then((m) => m.WaitingVisitorsWidget),
  'launch-control/stock-for-launch': () =>
    import(
      '@marketplace/merchandising/launch-control/widget-stock-for-launch'
    ).then((m) => m.StockForLaunchWidget),
};
