// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {
  'landing/hero': () =>
    import('@marketplace/discovery/landing/widget-hero').then(
      (m) => m.HeroWidget,
    ),
  'landing/banner': () =>
    import('@marketplace/discovery/landing/widget-banner').then(
      (m) => m.BannerWidget,
    ),
  'landing/trust-strip': () =>
    import('@marketplace/discovery/landing/widget-trust-strip').then(
      (m) => m.TrustStripWidget,
    ),
  'landing/market-highlights': () =>
    import('@marketplace/discovery/landing/widget-market-highlights').then(
      (m) => m.MarketHighlightsWidget,
    ),
  'landing/newsletter-signup': () =>
    import('@marketplace/discovery/landing/widget-newsletter-signup').then(
      (m) => m.NewsletterSignupWidget,
    ),
  'categories/category-menu': () =>
    import('@marketplace/discovery/categories/widget-category-menu').then(
      (m) => m.CategoryMenuWidget,
    ),
  'categories/category-grid': () =>
    import('@marketplace/discovery/categories/widget-category-grid').then(
      (m) => m.CategoryGridWidget,
    ),
  'categories/breadcrumbs': () =>
    import('@marketplace/discovery/categories/widget-breadcrumbs').then(
      (m) => m.BreadcrumbsWidget,
    ),
  'collections/collection-carousel': () =>
    import(
      '@marketplace/discovery/collections/widget-collection-carousel'
    ).then((m) => m.CollectionCarouselWidget),
  'collections/collection-grid': () =>
    import('@marketplace/discovery/collections/widget-collection-grid').then(
      (m) => m.CollectionGridWidget,
    ),
  'recommendations/similar-listings': () =>
    import(
      '@marketplace/discovery/recommendations/widget-similar-listings'
    ).then((m) => m.SimilarListingsWidget),
  'recommendations/recently-viewed': () =>
    import(
      '@marketplace/discovery/recommendations/widget-recently-viewed'
    ).then((m) => m.RecentlyViewedWidget),
  'recommendations/bought-together': () =>
    import(
      '@marketplace/discovery/recommendations/widget-bought-together'
    ).then((m) => m.BoughtTogetherWidget),
  'guides/guide-teaser': () =>
    import('@marketplace/discovery/guides/widget-guide-teaser').then(
      (m) => m.GuideTeaserWidget,
    ),
  'guides/related-guides': () =>
    import('@marketplace/discovery/guides/widget-related-guides').then(
      (m) => m.RelatedGuidesWidget,
    ),
  'saved/favourites-strip': () =>
    import('@marketplace/discovery/saved/widget-favourites-strip').then(
      (m) => m.FavouritesStripWidget,
    ),
  'compare/compare-tray': () =>
    import('@marketplace/discovery/compare/widget-compare-tray').then(
      (m) => m.CompareTrayWidget,
    ),
  'deals/deal-of-the-day': () =>
    import('@marketplace/discovery/deals/widget-deal-of-the-day').then(
      (m) => m.DealOfTheDayWidget,
    ),
  'deals/deal-countdown': () =>
    import('@marketplace/discovery/deals/widget-deal-countdown').then(
      (m) => m.DealCountdownWidget,
    ),
  'trends/trending-now': () =>
    import('@marketplace/discovery/trends/widget-trending-now').then(
      (m) => m.TrendingNowWidget,
    ),
  'trends/price-index': () =>
    import('@marketplace/discovery/trends/widget-price-index').then(
      (m) => m.PriceIndexWidget,
    ),
  'events/upcoming-events': () =>
    import('@marketplace/discovery/events/widget-upcoming-events').then(
      (m) => m.UpcomingEventsWidget,
    ),
};
