// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'banners/image-banner': () =>
    import('@marketplace/blocks/banners/widget-image-banner').then(
      (m) => m.ImageBannerWidget,
    ),
  'banners/promo-tile': () =>
    import('@marketplace/blocks/banners/widget-promo-tile').then(
      (m) => m.PromoTileWidget,
    ),
  'banners/app-download': () =>
    import('@marketplace/blocks/banners/widget-app-download').then(
      (m) => m.AppDownloadWidget,
    ),
  'heroes/search-hero': () =>
    import('@marketplace/blocks/heroes/widget-search-hero').then(
      (m) => m.SearchHeroWidget,
    ),
  'heroes/video-hero': () =>
    import('@marketplace/blocks/heroes/widget-video-hero').then(
      (m) => m.VideoHeroWidget,
    ),
  'heroes/slider-hero': () =>
    import('@marketplace/blocks/heroes/widget-slider-hero').then(
      (m) => m.SliderHeroWidget,
    ),
  'heroes/product-hero': () =>
    import('@marketplace/blocks/heroes/widget-product-hero').then(
      (m) => m.ProductHeroWidget,
    ),
  'heroes/editorial-hero': () =>
    import('@marketplace/blocks/heroes/widget-editorial-hero').then(
      (m) => m.EditorialHeroWidget,
    ),
  'heroes/event-hero': () =>
    import('@marketplace/blocks/heroes/widget-event-hero').then(
      (m) => m.EventHeroWidget,
    ),
  'listings/listing-carousel': () =>
    import('@marketplace/blocks/listings/widget-listing-carousel').then(
      (m) => m.ListingCarouselWidget,
    ),
  'listings/listing-grid': () =>
    import('@marketplace/blocks/listings/widget-listing-grid').then(
      (m) => m.ListingGridWidget,
    ),
  'showcases/brand-wall': () =>
    import('@marketplace/blocks/showcases/widget-brand-wall').then(
      (m) => m.BrandWallWidget,
    ),
  'showcases/lookbook': () =>
    import('@marketplace/blocks/showcases/widget-lookbook').then(
      (m) => m.LookbookWidget,
    ),
  'showcases/seller-grid': () =>
    import('@marketplace/blocks/showcases/widget-seller-grid').then(
      (m) => m.SellerGridWidget,
    ),
  'showcases/video-reel': () =>
    import('@marketplace/blocks/showcases/widget-video-reel').then(
      (m) => m.VideoReelWidget,
    ),
  'ads/display-ad': () =>
    import('@marketplace/blocks/ads/widget-display-ad').then(
      (m) => m.DisplayAdWidget,
    ),
  'ads/native-ad': () =>
    import('@marketplace/blocks/ads/widget-native-ad').then(
      (m) => m.NativeAdWidget,
    ),
  'ads/interstitial': () =>
    import('@marketplace/blocks/ads/widget-interstitial').then(
      (m) => m.InterstitialWidget,
    ),
  'ads/video-ad': () =>
    import('@marketplace/blocks/ads/widget-video-ad').then(
      (m) => m.VideoAdWidget,
    ),
  'ads/shoppable-ad': () =>
    import('@marketplace/blocks/ads/widget-shoppable-ad').then(
      (m) => m.ShoppableAdWidget,
    ),
  'media/image-block': () =>
    import('@marketplace/blocks/media/widget-image-block').then(
      (m) => m.ImageBlockWidget,
    ),
  'media/gallery-block': () =>
    import('@marketplace/blocks/media/widget-gallery-block').then(
      (m) => m.GalleryBlockWidget,
    ),
  'media/video-block': () =>
    import('@marketplace/blocks/media/widget-video-block').then(
      (m) => m.VideoBlockWidget,
    ),
  'media/audio-block': () =>
    import('@marketplace/blocks/media/widget-audio-block').then(
      (m) => m.AudioBlockWidget,
    ),
  'social-proof/testimonials': () =>
    import('@marketplace/blocks/social-proof/widget-testimonials').then(
      (m) => m.TestimonialsWidget,
    ),
  'social-proof/rating-bar': () =>
    import('@marketplace/blocks/social-proof/widget-rating-bar').then(
      (m) => m.RatingBarWidget,
    ),
  'social-proof/activity-ticker': () =>
    import('@marketplace/blocks/social-proof/widget-activity-ticker').then(
      (m) => m.ActivityTickerWidget,
    ),
  'text/rich-text': () =>
    import('@marketplace/blocks/text/widget-rich-text').then(
      (m) => m.RichTextWidget,
    ),
  'text/quote': () =>
    import('@marketplace/blocks/text/widget-quote').then((m) => m.QuoteWidget),
  'text/questions-and-answers-block': () =>
    import('@marketplace/blocks/text/widget-questions-and-answers-block').then(
      (m) => m.QuestionsAndAnswersBlockWidget,
    ),
  'text/steps': () =>
    import('@marketplace/blocks/text/widget-steps').then((m) => m.StepsWidget),
  'text/text-table': () =>
    import('@marketplace/blocks/text/widget-text-table').then(
      (m) => m.TextTableWidget,
    ),
  'text/contents-list': () =>
    import('@marketplace/blocks/text/widget-contents-list').then(
      (m) => m.ContentsListWidget,
    ),
  'calls-to-action/button-row': () =>
    import('@marketplace/blocks/calls-to-action/widget-button-row').then(
      (m) => m.ButtonRowWidget,
    ),
  'calls-to-action/contact-card': () =>
    import('@marketplace/blocks/calls-to-action/widget-contact-card').then(
      (m) => m.ContactCardWidget,
    ),
  'calls-to-action/download-card': () =>
    import('@marketplace/blocks/calls-to-action/widget-download-card').then(
      (m) => m.DownloadCardWidget,
    ),
  'questionnaires/survey': () =>
    import('@marketplace/blocks/questionnaires/widget-survey').then(
      (m) => m.SurveyWidget,
    ),
  'questionnaires/poll': () =>
    import('@marketplace/blocks/questionnaires/widget-poll').then(
      (m) => m.PollWidget,
    ),
  'questionnaires/enquiry': () =>
    import('@marketplace/blocks/questionnaires/widget-enquiry').then(
      (m) => m.EnquiryWidget,
    ),
  'places/store-locator': () =>
    import('@marketplace/blocks/places/widget-store-locator').then(
      (m) => m.StoreLocatorWidget,
    ),
  'places/branch-card': () =>
    import('@marketplace/blocks/places/widget-branch-card').then(
      (m) => m.BranchCardWidget,
    ),
  'feeds/activity-feed': preset('records/explorer/record-list', {
    kind: 'review',
    title: 'What is happening',
    empty: 'It is quiet so far',
    as: 'grid',
    sort: '-createdAt',
    filters: [],
    whenEmpty: 'hide',
  }),
  'feeds/social-feed': () =>
    import('@marketplace/blocks/feeds/widget-social-feed').then(
      (m) => m.SocialFeedWidget,
    ),
  'feeds/live-stream': () =>
    import('@marketplace/blocks/feeds/widget-live-stream').then(
      (m) => m.LiveStreamWidget,
    ),
  'numbers/figure-row': () =>
    import('@marketplace/blocks/numbers/widget-figure-row').then(
      (m) => m.FigureRowWidget,
    ),
  'numbers/chart-block': () =>
    import('@marketplace/blocks/numbers/widget-chart-block').then(
      (m) => m.ChartBlockWidget,
    ),
  'shopfronts/shop-header': () =>
    import('@marketplace/blocks/shopfronts/widget-shop-header').then(
      (m) => m.ShopHeaderWidget,
    ),
  'shopfronts/about-the-shop': () =>
    import('@marketplace/blocks/shopfronts/widget-about-the-shop').then(
      (m) => m.AboutTheShopWidget,
    ),
  'shopfronts/shop-policies': () =>
    import('@marketplace/blocks/shopfronts/widget-shop-policies').then(
      (m) => m.ShopPoliciesWidget,
    ),
  'shopfronts/shop-hours': () =>
    import('@marketplace/blocks/shopfronts/widget-shop-hours').then(
      (m) => m.ShopHoursWidget,
    ),
  'notices/not-found': () =>
    import('@marketplace/blocks/notices/widget-not-found').then(
      (m) => m.NotFoundWidget,
    ),
  'notices/maintenance': () =>
    import('@marketplace/blocks/notices/widget-maintenance').then(
      (m) => m.MaintenanceWidget,
    ),
  'notices/coming-soon': () =>
    import('@marketplace/blocks/notices/widget-coming-soon').then(
      (m) => m.ComingSoonWidget,
    ),
  'notices/age-check': () =>
    import('@marketplace/blocks/notices/widget-age-check').then(
      (m) => m.AgeCheckWidget,
    ),
  'notices/country-choice': () =>
    import('@marketplace/blocks/notices/widget-country-choice').then(
      (m) => m.CountryChoiceWidget,
    ),
};
