// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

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
  'category-curation/dead-ends': () =>
    import(
      '@marketplace/merchandising/category-curation/widget-dead-ends'
    ).then((m) => m.DeadEndsWidget),
  'category-curation/conversion-by-rank': () =>
    import(
      '@marketplace/merchandising/category-curation/widget-conversion-by-rank'
    ).then((m) => m.ConversionByRankWidget),
  'ranking-rules/active-boosts': () =>
    import(
      '@marketplace/merchandising/ranking-rules/widget-active-boosts'
    ).then((m) => m.ActiveBoostsWidget),
  'ranking-rules/clashing-rules': () =>
    import(
      '@marketplace/merchandising/ranking-rules/widget-clashing-rules'
    ).then((m) => m.ClashingRulesWidget),
  'ranking-rules/biggest-mover': () =>
    import(
      '@marketplace/merchandising/ranking-rules/widget-biggest-mover'
    ).then((m) => m.BiggestMoverWidget),
  'synonyms/no-results-today': () =>
    import('@marketplace/merchandising/synonyms/widget-no-results-today').then(
      (m) => m.NoResultsTodayWidget,
    ),
  'synonyms/new-terms': () =>
    import('@marketplace/merchandising/synonyms/widget-new-terms').then(
      (m) => m.NewTermsWidget,
    ),
  'synonyms/helpful-synonyms': () =>
    import('@marketplace/merchandising/synonyms/widget-helpful-synonyms').then(
      (m) => m.HelpfulSynonymsWidget,
    ),
  'collections-planning/going-live': () =>
    import(
      '@marketplace/merchandising/collections-planning/widget-going-live'
    ).then((m) => m.GoingLiveWidget),
  'collections-planning/thin-collections': () =>
    import(
      '@marketplace/merchandising/collections-planning/widget-thin-collections'
    ).then((m) => m.ThinCollectionsWidget),
  'collections-planning/sold-out-share': () =>
    import(
      '@marketplace/merchandising/collections-planning/widget-sold-out-share'
    ).then((m) => m.SoldOutShareWidget),
  'assortment/range-health': () =>
    import('@marketplace/merchandising/assortment/widget-range-health').then(
      (m) => m.RangeHealthWidget,
    ),
  'assortment/gaps': () =>
    import('@marketplace/merchandising/assortment/widget-gaps').then(
      (m) => m.GapsWidget,
    ),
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
  'visual/fresh-looks': () =>
    import('@marketplace/merchandising/visual/widget-fresh-looks').then(
      (m) => m.FreshLooksWidget,
    ),
  'slots/unsold-slots': () =>
    import('@marketplace/merchandising/slots/widget-unsold-slots').then(
      (m) => m.UnsoldSlotsWidget,
    ),
  'slots/next-change': () =>
    import('@marketplace/merchandising/slots/widget-next-change').then(
      (m) => m.NextChangeWidget,
    ),
  'slots/yield-today': () =>
    import('@marketplace/merchandising/slots/widget-yield-today').then(
      (m) => m.YieldTodayWidget,
    ),
  'cross-sell/suggested-pairs': () =>
    import('@marketplace/merchandising/cross-sell/widget-suggested-pairs').then(
      (m) => m.SuggestedPairsWidget,
    ),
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
  'labels-badges/expiring-badges': () =>
    import(
      '@marketplace/merchandising/labels-badges/widget-expiring-badges'
    ).then((m) => m.ExpiringBadgesWidget),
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
  'brand-stores/stale-stores': () =>
    import('@marketplace/merchandising/brand-stores/widget-stale-stores').then(
      (m) => m.StaleStoresWidget,
    ),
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
