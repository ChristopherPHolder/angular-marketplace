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
  'search/results/result-list': () =>
    import('@marketplace/search/results/widget-result-list').then(
      (m) => m.ResultListSettings,
    ),
  'search/results/result-map': () =>
    import('@marketplace/search/results/widget-result-map').then(
      (m) => m.ResultMapSettings,
    ),
  'search/results/result-gallery': () =>
    import('@marketplace/search/results/widget-result-gallery').then(
      (m) => m.ResultGallerySettings,
    ),
  'search/results/sort-menu': () =>
    import('@marketplace/search/results/widget-sort-menu').then(
      (m) => m.SortMenuSettings,
    ),
  'search/results/result-grid': () =>
    import('@marketplace/search/results/widget-result-grid').then(
      (m) => m.ResultGridSettings,
    ),
  'search/results/result-calendar': () =>
    import('@marketplace/search/results/widget-result-calendar').then(
      (m) => m.ResultCalendarSettings,
    ),
  'search/results/result-comparison': () =>
    import('@marketplace/search/results/widget-result-comparison').then(
      (m) => m.ResultComparisonSettings,
    ),
  'search/results/grouped-results': () =>
    import('@marketplace/search/results/widget-grouped-results').then(
      (m) => m.GroupedResultsSettings,
    ),
  'search/results/no-results': () =>
    import('@marketplace/search/results/widget-no-results').then(
      (m) => m.NoResultsSettings,
    ),
  'search/query/search-bar': () =>
    import('@marketplace/search/query/widget-search-bar').then(
      (m) => m.SearchBarSettings,
    ),
  'search/query/suggestions': () =>
    import('@marketplace/search/query/widget-suggestions').then(
      (m) => m.SuggestionsSettings,
    ),
  'search/query/recent-searches': () =>
    import('@marketplace/search/query/widget-recent-searches').then(
      (m) => m.RecentSearchesSettings,
    ),
  'search/query/spelling-correction': () =>
    import('@marketplace/search/query/widget-spelling-correction').then(
      (m) => m.SpellingCorrectionSettings,
    ),
  'search/filters/filter-panel': () =>
    import('@marketplace/search/filters/widget-filter-panel').then(
      (m) => m.FilterPanelSettings,
    ),
  'search/filters/active-filters': () =>
    import('@marketplace/search/filters/widget-active-filters').then(
      (m) => m.ActiveFiltersSettings,
    ),
  'search/filters/quick-filters': () =>
    import('@marketplace/search/filters/widget-quick-filters').then(
      (m) => m.QuickFiltersSettings,
    ),
  'search/filters/price-histogram': () =>
    import('@marketplace/search/filters/widget-price-histogram').then(
      (m) => m.PriceHistogramSettings,
    ),
  'search/map-search/draw-an-area': () =>
    import('@marketplace/search/map-search/widget-draw-an-area').then(
      (m) => m.DrawAnAreaSettings,
    ),
  'search/map-search/nearby-listings': () =>
    import('@marketplace/search/map-search/widget-nearby-listings').then(
      (m) => m.NearbyListingsSettings,
    ),
  'search/map-search/location-picker': () =>
    import('@marketplace/search/map-search/widget-location-picker').then(
      (m) => m.LocationPickerSettings,
    ),
  'search/photo-search/photo-search-button': () =>
    import('@marketplace/search/photo-search/widget-photo-search-button').then(
      (m) => m.PhotoSearchButtonSettings,
    ),
  'search/voice-search/voice-search-button': () =>
    import('@marketplace/search/voice-search/widget-voice-search-button').then(
      (m) => m.VoiceSearchButtonSettings,
    ),
  'search/chat-search/search-chat': () =>
    import('@marketplace/search/chat-search/widget-search-chat').then(
      (m) => m.SearchChatSettings,
    ),
  'search/guided-search/finder-teaser': () =>
    import('@marketplace/search/guided-search/widget-finder-teaser').then(
      (m) => m.FinderTeaserSettings,
    ),
  'search/number-search/number-field': () =>
    import('@marketplace/search/number-search/widget-number-field').then(
      (m) => m.NumberFieldSettings,
    ),
  'search/saved-searches/save-this-search': () =>
    import('@marketplace/search/saved-searches/widget-save-this-search').then(
      (m) => m.SaveThisSearchSettings,
    ),
  'search/saved-searches/new-matches': () =>
    import('@marketplace/search/saved-searches/widget-new-matches').then(
      (m) => m.NewMatchesSettings,
    ),
  'search/wanted/wanted-card': () =>
    import('@marketplace/search/wanted/widget-wanted-card').then(
      (m) => m.WantedCardSettings,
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
  'purchase/bag/buy-box': () =>
    import('@marketplace/purchase/bag/widget-buy-box').then(
      (m) => m.BuyBoxSettings,
    ),
  'purchase/bag/bag-summary': () =>
    import('@marketplace/purchase/bag/widget-bag-summary').then(
      (m) => m.BagSummarySettings,
    ),
  'purchase/bag/bag-button': () =>
    import('@marketplace/purchase/bag/widget-bag-button').then(
      (m) => m.BagButtonSettings,
    ),
  'purchase/bag/saved-for-later': () =>
    import('@marketplace/purchase/bag/widget-saved-for-later').then(
      (m) => m.SavedForLaterSettings,
    ),
  'purchase/offers/offer-button': () =>
    import('@marketplace/purchase/offers/widget-offer-button').then(
      (m) => m.OfferButtonSettings,
    ),
  'purchase/offers/offer-status': () =>
    import('@marketplace/purchase/offers/widget-offer-status').then(
      (m) => m.OfferStatusSettings,
    ),
  'purchase/auctions/bid-box': () =>
    import('@marketplace/purchase/auctions/widget-bid-box').then(
      (m) => m.BidBoxSettings,
    ),
  'purchase/auctions/countdown': () =>
    import('@marketplace/purchase/auctions/widget-countdown').then(
      (m) => m.CountdownSettings,
    ),
  'purchase/auctions/bid-history': () =>
    import('@marketplace/purchase/auctions/widget-bid-history').then(
      (m) => m.BidHistorySettings,
    ),
  'purchase/checkout/order-summary': () =>
    import('@marketplace/purchase/checkout/widget-order-summary').then(
      (m) => m.OrderSummarySettings,
    ),
  'purchase/checkout/express-checkout': () =>
    import('@marketplace/purchase/checkout/widget-express-checkout').then(
      (m) => m.ExpressCheckoutSettings,
    ),
  'purchase/payments/deposit': () =>
    import('@marketplace/purchase/payments/widget-deposit').then(
      (m) => m.DepositSettings,
    ),
  'purchase/payments/installment-picker': () =>
    import('@marketplace/purchase/payments/widget-installment-picker').then(
      (m) => m.InstallmentPickerSettings,
    ),
  'purchase/vouchers/voucher-field': () =>
    import('@marketplace/purchase/vouchers/widget-voucher-field').then(
      (m) => m.VoucherFieldSettings,
    ),
  'purchase/vouchers/voucher-banner': () =>
    import('@marketplace/purchase/vouchers/widget-voucher-banner').then(
      (m) => m.VoucherBannerSettings,
    ),
  'purchase/gift-cards/gift-card-balance': () =>
    import('@marketplace/purchase/gift-cards/widget-gift-card-balance').then(
      (m) => m.GiftCardBalanceSettings,
    ),
  'purchase/reservations/reserve-button': () =>
    import('@marketplace/purchase/reservations/widget-reserve-button').then(
      (m) => m.ReserveButtonSettings,
    ),
  'purchase/subscriptions/subscribe-and-save': () =>
    import(
      '@marketplace/purchase/subscriptions/widget-subscribe-and-save'
    ).then((m) => m.SubscribeAndSaveSettings),
  'purchase/escrow/escrow-explainer': () =>
    import('@marketplace/purchase/escrow/widget-escrow-explainer').then(
      (m) => m.EscrowExplainerSettings,
    ),
  'purchase/contracts/contract-status': () =>
    import('@marketplace/purchase/contracts/widget-contract-status').then(
      (m) => m.ContractStatusSettings,
    ),
  'purchase/taxes/tax-estimate': () =>
    import('@marketplace/purchase/taxes/widget-tax-estimate').then(
      (m) => m.TaxEstimateSettings,
    ),
  'purchase/taxes/import-duties': () =>
    import('@marketplace/purchase/taxes/widget-import-duties').then(
      (m) => m.ImportDutiesSettings,
    ),
  'insights/summary/performance-score': () =>
    import('@marketplace/insights/summary/widget-performance-score').then(
      (m) => m.PerformanceScoreSettings,
    ),
  'insights/summary/what-changed': () =>
    import('@marketplace/insights/summary/widget-what-changed').then(
      (m) => m.WhatChangedSettings,
    ),
  'insights/visibility/impressions-chart': () =>
    import('@marketplace/insights/visibility/widget-impressions-chart').then(
      (m) => m.ImpressionsChartSettings,
    ),
  'insights/visibility/search-position': () =>
    import('@marketplace/insights/visibility/widget-search-position').then(
      (m) => m.SearchPositionSettings,
    ),
  'insights/visibility/visibility-tips': () =>
    import('@marketplace/insights/visibility/widget-visibility-tips').then(
      (m) => m.VisibilityTipsSettings,
    ),
  'insights/search-terms/top-search-terms': () =>
    import('@marketplace/insights/search-terms/widget-top-search-terms').then(
      (m) => m.TopSearchTermsSettings,
    ),
  'insights/search-terms/missed-searches': () =>
    import('@marketplace/insights/search-terms/widget-missed-searches').then(
      (m) => m.MissedSearchesSettings,
    ),
  'insights/traffic/views-chart': () =>
    import('@marketplace/insights/traffic/widget-views-chart').then(
      (m) => m.ViewsChartSettings,
    ),
  'insights/engagement/favourites-trend': () =>
    import('@marketplace/insights/engagement/widget-favourites-trend').then(
      (m) => m.FavouritesTrendSettings,
    ),
  'insights/conversion/conversion-chart': () =>
    import('@marketplace/insights/conversion/widget-conversion-chart').then(
      (m) => m.ConversionChartSettings,
    ),
  'insights/revenue/revenue-chart': () =>
    import('@marketplace/insights/revenue/widget-revenue-chart').then(
      (m) => m.RevenueChartSettings,
    ),
  'insights/revenue/best-sellers': () =>
    import('@marketplace/insights/revenue/widget-best-sellers').then(
      (m) => m.BestSellersSettings,
    ),
  'insights/customers/buyer-map': () =>
    import('@marketplace/insights/customers/widget-buyer-map').then(
      (m) => m.BuyerMapSettings,
    ),
  'insights/benchmarks/benchmark-card': () =>
    import('@marketplace/insights/benchmarks/widget-benchmark-card').then(
      (m) => m.BenchmarkCardSettings,
    ),
  'insights/ad-impact/ad-contribution': () =>
    import('@marketplace/insights/ad-impact/widget-ad-contribution').then(
      (m) => m.AdContributionSettings,
    ),
  'insights/forecasts/demand-chart': () =>
    import('@marketplace/insights/forecasts/widget-demand-chart').then(
      (m) => m.DemandChartSettings,
    ),
  'insights/alerts/latest-insight-alerts': () =>
    import('@marketplace/insights/alerts/widget-latest-insight-alerts').then(
      (m) => m.LatestInsightAlertsSettings,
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
  'blocks/media/image-block': () =>
    import('@marketplace/blocks/media/widget-image-block').then(
      (m) => m.ImageBlockSettings,
    ),
  'blocks/media/gallery-block': () =>
    import('@marketplace/blocks/media/widget-gallery-block').then(
      (m) => m.GalleryBlockSettings,
    ),
  'blocks/media/video-block': () =>
    import('@marketplace/blocks/media/widget-video-block').then(
      (m) => m.VideoBlockSettings,
    ),
  'blocks/media/audio-block': () =>
    import('@marketplace/blocks/media/widget-audio-block').then(
      (m) => m.AudioBlockSettings,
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
  'blocks/calls-to-action/button-row': () =>
    import('@marketplace/blocks/calls-to-action/widget-button-row').then(
      (m) => m.ButtonRowSettings,
    ),
  'blocks/calls-to-action/contact-card': () =>
    import('@marketplace/blocks/calls-to-action/widget-contact-card').then(
      (m) => m.ContactCardSettings,
    ),
  'blocks/calls-to-action/download-card': () =>
    import('@marketplace/blocks/calls-to-action/widget-download-card').then(
      (m) => m.DownloadCardSettings,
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
