// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'details/gallery': () =>
    import('@marketplace/listing/details/widget-gallery').then(
      (m) => m.GalleryWidget,
    ),
  'details/key-facts': () =>
    import('@marketplace/listing/details/widget-key-facts').then(
      (m) => m.KeyFactsWidget,
    ),
  'details/description': () =>
    import('@marketplace/listing/details/widget-description').then(
      (m) => m.DescriptionWidget,
    ),
  'details/specifications': () =>
    import('@marketplace/listing/details/widget-specifications').then(
      (m) => m.SpecificationsWidget,
    ),
  'details/documents': () =>
    import('@marketplace/listing/details/widget-documents').then(
      (m) => m.DocumentsWidget,
    ),
  'details/share-menu': () =>
    import('@marketplace/listing/details/widget-share-menu').then(
      (m) => m.ShareMenuWidget,
    ),
  'details/listing-heading': () =>
    import('@marketplace/listing/details/widget-listing-heading').then(
      (m) => m.ListingHeadingWidget,
    ),
  'details/price-box': () =>
    import('@marketplace/listing/details/widget-price-box').then(
      (m) => m.PriceBoxWidget,
    ),
  'details/way-back': () =>
    import('@marketplace/listing/details/widget-way-back').then(
      (m) => m.WayBackWidget,
    ),
  'details/quick-actions': () =>
    import('@marketplace/listing/details/widget-quick-actions').then(
      (m) => m.QuickActionsWidget,
    ),
  'history/ownership-timeline': () =>
    import('@marketplace/listing/history/widget-ownership-timeline').then(
      (m) => m.OwnershipTimelineWidget,
    ),
  'history/service-records': () =>
    import('@marketplace/listing/history/widget-service-records').then(
      (m) => m.ServiceRecordsWidget,
    ),
  'questions/questions-and-answers': () =>
    import('@marketplace/listing/questions/widget-questions-and-answers').then(
      (m) => m.QuestionsAndAnswersWidget,
    ),
  'questions/ask-a-question': () =>
    import('@marketplace/listing/questions/widget-ask-a-question').then(
      (m) => m.AskAQuestionWidget,
    ),
  'reviews/rating-summary': () =>
    import('@marketplace/listing/reviews/widget-rating-summary').then(
      (m) => m.RatingSummaryWidget,
    ),
  'reviews/review-list': () =>
    import('@marketplace/listing/reviews/widget-review-list').then(
      (m) => m.ReviewListWidget,
    ),
  'reviews/review-photos': () =>
    import('@marketplace/listing/reviews/widget-review-photos').then(
      (m) => m.ReviewPhotosWidget,
    ),
  'sellers/seller-card': () =>
    import('@marketplace/listing/sellers/widget-seller-card').then(
      (m) => m.SellerCardWidget,
    ),
  'sellers/more-from-this-seller': () =>
    import('@marketplace/listing/sellers/widget-more-from-this-seller').then(
      (m) => m.MoreFromThisSellerWidget,
    ),
  'sellers/seller-badges': () =>
    import('@marketplace/listing/sellers/widget-seller-badges').then(
      (m) => m.SellerBadgesWidget,
    ),
  'pricing/price-rating': () =>
    import('@marketplace/listing/pricing/widget-price-rating').then(
      (m) => m.PriceRatingWidget,
    ),
  'pricing/price-history': () =>
    import('@marketplace/listing/pricing/widget-price-history').then(
      (m) => m.PriceHistoryWidget,
    ),
  'pricing/price-alert': () =>
    import('@marketplace/listing/pricing/widget-price-alert').then(
      (m) => m.PriceAlertWidget,
    ),
  'viewings/viewing-slots': () =>
    import('@marketplace/listing/viewings/widget-viewing-slots').then(
      (m) => m.ViewingSlotsWidget,
    ),
  'viewings/viewing-reminder': () =>
    import('@marketplace/listing/viewings/widget-viewing-reminder').then(
      (m) => m.ViewingReminderWidget,
    ),
  'media/video-player': () =>
    import('@marketplace/listing/media/widget-video-player').then(
      (m) => m.VideoPlayerWidget,
    ),
  'media/360-view': () =>
    import('@marketplace/listing/media/widget-360-view').then(
      (m) => m.View360Widget,
    ),
  'condition/condition-summary': () =>
    import('@marketplace/listing/condition/widget-condition-summary').then(
      (m) => m.ConditionSummaryWidget,
    ),
  'condition/inspection-badge': () =>
    import('@marketplace/listing/condition/widget-inspection-badge').then(
      (m) => m.InspectionBadgeWidget,
    ),
  'availability/stock-level': () =>
    import('@marketplace/listing/availability/widget-stock-level').then(
      (m) => m.StockLevelWidget,
    ),
  'availability/availability-calendar': () =>
    import(
      '@marketplace/listing/availability/widget-availability-calendar'
    ).then((m) => m.AvailabilityCalendarWidget),
  'variants/variant-picker': () =>
    import('@marketplace/listing/variants/widget-variant-picker').then(
      (m) => m.VariantPickerWidget,
    ),
  'location/map': () =>
    import('@marketplace/listing/location/widget-map').then((m) => m.MapWidget),
  'location/distance': () =>
    import('@marketplace/listing/location/widget-distance').then(
      (m) => m.DistanceWidget,
    ),
};
