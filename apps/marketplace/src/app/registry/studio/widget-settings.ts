// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Type } from '@angular/core';

/** The form each widget brings for its own options. */
export const widgetSettings: Readonly<
  Record<string, () => Promise<Type<unknown>>>
> = {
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
  'blocks/banners/announcement-strip': () =>
    import('@marketplace/blocks/banners/widget-announcement-strip').then(
      (m) => m.AnnouncementStripSettings,
    ),
  'blocks/banners/image-banner': () =>
    import('@marketplace/blocks/banners/widget-image-banner').then(
      (m) => m.ImageBannerSettings,
    ),
  'blocks/banners/promo-tile': () =>
    import('@marketplace/blocks/banners/widget-promo-tile').then(
      (m) => m.PromoTileSettings,
    ),
  'blocks/banners/sticky-banner': () =>
    import('@marketplace/blocks/banners/widget-sticky-banner').then(
      (m) => m.StickyBannerSettings,
    ),
  'blocks/banners/category-banner': () =>
    import('@marketplace/blocks/banners/widget-category-banner').then(
      (m) => m.CategoryBannerSettings,
    ),
  'blocks/banners/app-download': () =>
    import('@marketplace/blocks/banners/widget-app-download').then(
      (m) => m.AppDownloadSettings,
    ),
  'blocks/banners/sign-in-nudge': () =>
    import('@marketplace/blocks/banners/widget-sign-in-nudge').then(
      (m) => m.SignInNudgeSettings,
    ),
  'studio/themes/theme-preview': () =>
    import('@marketplace/studio/themes/widget-theme-preview').then(
      (m) => m.ThemePreviewSettings,
    ),
};
