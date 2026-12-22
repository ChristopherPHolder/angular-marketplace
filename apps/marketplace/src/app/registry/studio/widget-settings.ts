// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Type } from '@angular/core';

/** The form each widget brings for its own options. */
export const widgetSettings: Readonly<
  Record<string, () => Promise<Type<unknown>>>
> = {
  'discovery/landing/trust-strip': () =>
    import('@marketplace/discovery/landing/widget-trust-strip').then(
      (m) => m.TrustStripSettings,
    ),
  'discovery/landing/market-highlights': () =>
    import('@marketplace/discovery/landing/widget-market-highlights').then(
      (m) => m.MarketHighlightsSettings,
    ),
  'discovery/landing/newsletter-signup': () =>
    import('@marketplace/discovery/landing/widget-newsletter-signup').then(
      (m) => m.NewsletterSignupSettings,
    ),
  'discovery/categories/category-menu': () =>
    import('@marketplace/discovery/categories/widget-category-menu').then(
      (m) => m.CategoryMenuSettings,
    ),
  'discovery/categories/category-grid': () =>
    import('@marketplace/discovery/categories/widget-category-grid').then(
      (m) => m.CategoryGridSettings,
    ),
  'discovery/categories/breadcrumbs': () =>
    import('@marketplace/discovery/categories/widget-breadcrumbs').then(
      (m) => m.BreadcrumbsSettings,
    ),
  'discovery/collections/collection-carousel': () =>
    import(
      '@marketplace/discovery/collections/widget-collection-carousel'
    ).then((m) => m.CollectionCarouselSettings),
  'discovery/collections/collection-grid': () =>
    import('@marketplace/discovery/collections/widget-collection-grid').then(
      (m) => m.CollectionGridSettings,
    ),
  'discovery/recommendations/similar-listings': () =>
    import(
      '@marketplace/discovery/recommendations/widget-similar-listings'
    ).then((m) => m.SimilarListingsSettings),
  'discovery/recommendations/recently-viewed': () =>
    import(
      '@marketplace/discovery/recommendations/widget-recently-viewed'
    ).then((m) => m.RecentlyViewedSettings),
  'discovery/recommendations/bought-together': () =>
    import(
      '@marketplace/discovery/recommendations/widget-bought-together'
    ).then((m) => m.BoughtTogetherSettings),
  'discovery/guides/guide-teaser': () =>
    import('@marketplace/discovery/guides/widget-guide-teaser').then(
      (m) => m.GuideTeaserSettings,
    ),
  'discovery/guides/related-guides': () =>
    import('@marketplace/discovery/guides/widget-related-guides').then(
      (m) => m.RelatedGuidesSettings,
    ),
  'discovery/saved/favourites-strip': () =>
    import('@marketplace/discovery/saved/widget-favourites-strip').then(
      (m) => m.FavouritesStripSettings,
    ),
  'discovery/compare/compare-tray': () =>
    import('@marketplace/discovery/compare/widget-compare-tray').then(
      (m) => m.CompareTraySettings,
    ),
  'discovery/deals/deal-of-the-day': () =>
    import('@marketplace/discovery/deals/widget-deal-of-the-day').then(
      (m) => m.DealOfTheDaySettings,
    ),
  'discovery/deals/deal-countdown': () =>
    import('@marketplace/discovery/deals/widget-deal-countdown').then(
      (m) => m.DealCountdownSettings,
    ),
  'discovery/trends/trending-now': () =>
    import('@marketplace/discovery/trends/widget-trending-now').then(
      (m) => m.TrendingNowSettings,
    ),
  'discovery/trends/price-index': () =>
    import('@marketplace/discovery/trends/widget-price-index').then(
      (m) => m.PriceIndexSettings,
    ),
  'discovery/events/upcoming-events': () =>
    import('@marketplace/discovery/events/widget-upcoming-events').then(
      (m) => m.UpcomingEventsSettings,
    ),
  'listing/details/gallery': () =>
    import('@marketplace/listing/details/widget-gallery').then(
      (m) => m.GallerySettings,
    ),
  'listing/details/key-facts': () =>
    import('@marketplace/listing/details/widget-key-facts').then(
      (m) => m.KeyFactsSettings,
    ),
  'listing/details/description': () =>
    import('@marketplace/listing/details/widget-description').then(
      (m) => m.DescriptionSettings,
    ),
  'listing/details/specifications': () =>
    import('@marketplace/listing/details/widget-specifications').then(
      (m) => m.SpecificationsSettings,
    ),
  'listing/details/documents': () =>
    import('@marketplace/listing/details/widget-documents').then(
      (m) => m.DocumentsSettings,
    ),
  'listing/details/share-menu': () =>
    import('@marketplace/listing/details/widget-share-menu').then(
      (m) => m.ShareMenuSettings,
    ),
  'listing/history/ownership-timeline': () =>
    import('@marketplace/listing/history/widget-ownership-timeline').then(
      (m) => m.OwnershipTimelineSettings,
    ),
  'listing/history/service-records': () =>
    import('@marketplace/listing/history/widget-service-records').then(
      (m) => m.ServiceRecordsSettings,
    ),
  'listing/questions/questions-and-answers': () =>
    import('@marketplace/listing/questions/widget-questions-and-answers').then(
      (m) => m.QuestionsAndAnswersSettings,
    ),
  'listing/questions/ask-a-question': () =>
    import('@marketplace/listing/questions/widget-ask-a-question').then(
      (m) => m.AskAQuestionSettings,
    ),
  'listing/reviews/rating-summary': () =>
    import('@marketplace/listing/reviews/widget-rating-summary').then(
      (m) => m.RatingSummarySettings,
    ),
  'listing/reviews/review-list': () =>
    import('@marketplace/listing/reviews/widget-review-list').then(
      (m) => m.ReviewListSettings,
    ),
  'listing/reviews/review-photos': () =>
    import('@marketplace/listing/reviews/widget-review-photos').then(
      (m) => m.ReviewPhotosSettings,
    ),
  'listing/sellers/seller-card': () =>
    import('@marketplace/listing/sellers/widget-seller-card').then(
      (m) => m.SellerCardSettings,
    ),
  'listing/sellers/more-from-this-seller': () =>
    import('@marketplace/listing/sellers/widget-more-from-this-seller').then(
      (m) => m.MoreFromThisSellerSettings,
    ),
  'listing/sellers/seller-badges': () =>
    import('@marketplace/listing/sellers/widget-seller-badges').then(
      (m) => m.SellerBadgesSettings,
    ),
  'listing/pricing/price-rating': () =>
    import('@marketplace/listing/pricing/widget-price-rating').then(
      (m) => m.PriceRatingSettings,
    ),
  'listing/pricing/price-history': () =>
    import('@marketplace/listing/pricing/widget-price-history').then(
      (m) => m.PriceHistorySettings,
    ),
  'listing/pricing/price-alert': () =>
    import('@marketplace/listing/pricing/widget-price-alert').then(
      (m) => m.PriceAlertSettings,
    ),
  'listing/viewings/viewing-slots': () =>
    import('@marketplace/listing/viewings/widget-viewing-slots').then(
      (m) => m.ViewingSlotsSettings,
    ),
  'listing/viewings/viewing-reminder': () =>
    import('@marketplace/listing/viewings/widget-viewing-reminder').then(
      (m) => m.ViewingReminderSettings,
    ),
  'listing/media/video-player': () =>
    import('@marketplace/listing/media/widget-video-player').then(
      (m) => m.VideoPlayerSettings,
    ),
  'listing/media/360-view': () =>
    import('@marketplace/listing/media/widget-360-view').then(
      (m) => m.View360Settings,
    ),
  'listing/condition/condition-summary': () =>
    import('@marketplace/listing/condition/widget-condition-summary').then(
      (m) => m.ConditionSummarySettings,
    ),
  'listing/condition/inspection-badge': () =>
    import('@marketplace/listing/condition/widget-inspection-badge').then(
      (m) => m.InspectionBadgeSettings,
    ),
  'listing/availability/stock-level': () =>
    import('@marketplace/listing/availability/widget-stock-level').then(
      (m) => m.StockLevelSettings,
    ),
  'listing/availability/availability-calendar': () =>
    import(
      '@marketplace/listing/availability/widget-availability-calendar'
    ).then((m) => m.AvailabilityCalendarSettings),
  'listing/variants/variant-picker': () =>
    import('@marketplace/listing/variants/widget-variant-picker').then(
      (m) => m.VariantPickerSettings,
    ),
  'listing/location/map': () =>
    import('@marketplace/listing/location/widget-map').then(
      (m) => m.MapSettings,
    ),
  'listing/location/distance': () =>
    import('@marketplace/listing/location/widget-distance').then(
      (m) => m.DistanceSettings,
    ),
  'blocks/banners/image-banner': () =>
    import('@marketplace/blocks/banners/widget-image-banner').then(
      (m) => m.ImageBannerSettings,
    ),
  'blocks/banners/promo-tile': () =>
    import('@marketplace/blocks/banners/widget-promo-tile').then(
      (m) => m.PromoTileSettings,
    ),
  'blocks/banners/app-download': () =>
    import('@marketplace/blocks/banners/widget-app-download').then(
      (m) => m.AppDownloadSettings,
    ),
  'blocks/heroes/search-hero': () =>
    import('@marketplace/blocks/heroes/widget-search-hero').then(
      (m) => m.SearchHeroSettings,
    ),
  'blocks/heroes/video-hero': () =>
    import('@marketplace/blocks/heroes/widget-video-hero').then(
      (m) => m.VideoHeroSettings,
    ),
  'blocks/heroes/slider-hero': () =>
    import('@marketplace/blocks/heroes/widget-slider-hero').then(
      (m) => m.SliderHeroSettings,
    ),
  'blocks/heroes/product-hero': () =>
    import('@marketplace/blocks/heroes/widget-product-hero').then(
      (m) => m.ProductHeroSettings,
    ),
  'blocks/heroes/editorial-hero': () =>
    import('@marketplace/blocks/heroes/widget-editorial-hero').then(
      (m) => m.EditorialHeroSettings,
    ),
  'blocks/heroes/event-hero': () =>
    import('@marketplace/blocks/heroes/widget-event-hero').then(
      (m) => m.EventHeroSettings,
    ),
  'blocks/listings/listing-carousel': () =>
    import('@marketplace/blocks/listings/widget-listing-carousel').then(
      (m) => m.ListingCarouselSettings,
    ),
  'blocks/listings/listing-grid': () =>
    import('@marketplace/blocks/listings/widget-listing-grid').then(
      (m) => m.ListingGridSettings,
    ),
  'blocks/showcases/brand-wall': () =>
    import('@marketplace/blocks/showcases/widget-brand-wall').then(
      (m) => m.BrandWallSettings,
    ),
  'blocks/showcases/lookbook': () =>
    import('@marketplace/blocks/showcases/widget-lookbook').then(
      (m) => m.LookbookSettings,
    ),
  'blocks/showcases/seller-grid': () =>
    import('@marketplace/blocks/showcases/widget-seller-grid').then(
      (m) => m.SellerGridSettings,
    ),
  'blocks/showcases/video-reel': () =>
    import('@marketplace/blocks/showcases/widget-video-reel').then(
      (m) => m.VideoReelSettings,
    ),
  'blocks/text/rich-text': () =>
    import('@marketplace/blocks/text/widget-rich-text').then(
      (m) => m.RichTextSettings,
    ),
  'blocks/text/quote': () =>
    import('@marketplace/blocks/text/widget-quote').then(
      (m) => m.QuoteSettings,
    ),
  'blocks/text/questions-and-answers-block': () =>
    import('@marketplace/blocks/text/widget-questions-and-answers-block').then(
      (m) => m.QuestionsAndAnswersBlockSettings,
    ),
  'blocks/text/steps': () =>
    import('@marketplace/blocks/text/widget-steps').then(
      (m) => m.StepsSettings,
    ),
  'blocks/text/text-table': () =>
    import('@marketplace/blocks/text/widget-text-table').then(
      (m) => m.TextTableSettings,
    ),
  'blocks/text/contents-list': () =>
    import('@marketplace/blocks/text/widget-contents-list').then(
      (m) => m.ContentsListSettings,
    ),
  'studio/themes/theme-preview': () =>
    import('@marketplace/studio/themes/widget-theme-preview').then(
      (m) => m.ThemePreviewSettings,
    ),
  'studio/layouts/layout-preview': () =>
    import('@marketplace/studio/layouts/widget-layout-preview').then(
      (m) => m.LayoutPreviewSettings,
    ),
  'studio/widget-library/widget-picker': () =>
    import('@marketplace/studio/widget-library/widget-widget-picker').then(
      (m) => m.WidgetPickerSettings,
    ),
  'studio/modules/module-status': () =>
    import('@marketplace/studio/modules/widget-module-status').then(
      (m) => m.ModuleStatusSettings,
    ),
};
