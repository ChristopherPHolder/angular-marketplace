// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [],
  pages: [],
  widgets: [
    {
      name: 'blocks/banners/image-banner',
      label: 'Image banner',
      module: 'blocks/banners',
      designs: ['full-width', 'split', 'overlay'],
    },
    {
      name: 'blocks/banners/promo-tile',
      label: 'Promo tile',
      module: 'blocks/banners',
    },
    {
      name: 'blocks/banners/app-download',
      label: 'App download',
      module: 'blocks/banners',
    },
    {
      name: 'blocks/heroes/search-hero',
      label: 'Search hero',
      module: 'blocks/heroes',
      designs: ['centred', 'split', 'with-map', 'with-picture', 'on-the-water'],
    },
    {
      name: 'blocks/heroes/video-hero',
      label: 'Video hero',
      module: 'blocks/heroes',
    },
    {
      name: 'blocks/heroes/slider-hero',
      label: 'Slider hero',
      module: 'blocks/heroes',
      designs: ['full', 'banner'],
    },
    {
      name: 'blocks/heroes/product-hero',
      label: 'Product hero',
      module: 'blocks/heroes',
      designs: ['single', 'trio', 'stage', 'turning', 'scrolled'],
    },
    {
      name: 'blocks/heroes/editorial-hero',
      label: 'Editorial hero',
      module: 'blocks/heroes',
      designs: ['magazine', 'portrait'],
    },
    {
      name: 'blocks/heroes/event-hero',
      label: 'Event hero',
      module: 'blocks/heroes',
    },
    {
      name: 'blocks/listings/listing-carousel',
      label: 'Listing carousel',
      module: 'blocks/listings',
      designs: ['peek', 'coverflow', 'full-bleed'],
    },
    {
      name: 'blocks/listings/listing-grid',
      label: 'Listing grid',
      module: 'blocks/listings',
      designs: [
        'even',
        'masonry',
        'featured-first',
        'small-rows',
        'picture-card',
      ],
    },
    {
      name: 'blocks/showcases/brand-wall',
      label: 'Brand wall',
      module: 'blocks/showcases',
      designs: ['logos', 'cards'],
    },
    {
      name: 'blocks/showcases/lookbook',
      label: 'Lookbook',
      module: 'blocks/showcases',
      designs: ['hotspots', 'collage'],
    },
    {
      name: 'blocks/showcases/seller-grid',
      label: 'Seller grid',
      module: 'blocks/showcases',
      designs: ['cards', 'logos', 'passing-by'],
    },
    {
      name: 'blocks/showcases/video-reel',
      label: 'Video reel',
      module: 'blocks/showcases',
      designs: ['vertical', 'horizontal'],
    },
    {
      name: 'blocks/ads/display-ad',
      label: 'Display ad',
      module: 'blocks/ads',
    },
    { name: 'blocks/ads/native-ad', label: 'Native ad', module: 'blocks/ads' },
    {
      name: 'blocks/ads/interstitial',
      label: 'Interstitial',
      module: 'blocks/ads',
    },
    { name: 'blocks/ads/video-ad', label: 'Video ad', module: 'blocks/ads' },
    {
      name: 'blocks/ads/shoppable-ad',
      label: 'Shoppable ad',
      module: 'blocks/ads',
    },
    {
      name: 'blocks/media/image-block',
      label: 'Image block',
      module: 'blocks/media',
    },
    {
      name: 'blocks/media/gallery-block',
      label: 'Gallery block',
      module: 'blocks/media',
      designs: ['mosaic', 'strip'],
    },
    {
      name: 'blocks/media/video-block',
      label: 'Video block',
      module: 'blocks/media',
    },
    {
      name: 'blocks/media/audio-block',
      label: 'Audio block',
      module: 'blocks/media',
    },
    {
      name: 'blocks/social-proof/testimonials',
      label: 'Testimonials',
      module: 'blocks/social-proof',
      designs: ['wall', 'single'],
    },
    {
      name: 'blocks/social-proof/rating-bar',
      label: 'Rating bar',
      module: 'blocks/social-proof',
    },
    {
      name: 'blocks/social-proof/activity-ticker',
      label: 'Activity ticker',
      module: 'blocks/social-proof',
    },
    {
      name: 'blocks/text/rich-text',
      label: 'Rich text',
      module: 'blocks/text',
    },
    {
      name: 'blocks/text/quote',
      label: 'Quote',
      module: 'blocks/text',
      designs: ['large', 'with-portrait'],
    },
    {
      name: 'blocks/text/questions-and-answers-block',
      label: 'Questions and answers block',
      module: 'blocks/text',
      designs: ['accordion', 'two-columns'],
    },
    {
      name: 'blocks/text/steps',
      label: 'Steps',
      module: 'blocks/text',
      designs: ['numbered', 'with-images'],
    },
    {
      name: 'blocks/text/text-table',
      label: 'Text table',
      module: 'blocks/text',
    },
    {
      name: 'blocks/text/contents-list',
      label: 'Contents list',
      module: 'blocks/text',
    },
    { name: 'blocks/text/topics', label: 'Topics', module: 'blocks/text' },
    {
      name: 'blocks/text/checklist',
      label: 'Checklist',
      module: 'blocks/text',
    },
    {
      name: 'blocks/calls-to-action/button-row',
      label: 'Button row',
      module: 'blocks/calls-to-action',
      designs: ['in-a-box', 'centred'],
    },
    {
      name: 'blocks/calls-to-action/contact-card',
      label: 'Contact card',
      module: 'blocks/calls-to-action',
    },
    {
      name: 'blocks/calls-to-action/download-card',
      label: 'Download card',
      module: 'blocks/calls-to-action',
    },
    {
      name: 'blocks/questionnaires/survey',
      label: 'Survey',
      module: 'blocks/questionnaires',
    },
    {
      name: 'blocks/questionnaires/poll',
      label: 'Poll',
      module: 'blocks/questionnaires',
    },
    {
      name: 'blocks/questionnaires/enquiry',
      label: 'Enquiry',
      module: 'blocks/questionnaires',
    },
    {
      name: 'blocks/places/store-locator',
      label: 'Store locator',
      module: 'blocks/places',
    },
    {
      name: 'blocks/places/branch-card',
      label: 'Branch card',
      module: 'blocks/places',
    },
    {
      name: 'blocks/feeds/activity-feed',
      label: 'Activity feed',
      module: 'blocks/feeds',
      like: 'records/explorer/record-list',
    },
    {
      name: 'blocks/feeds/social-feed',
      label: 'Social feed',
      module: 'blocks/feeds',
      designs: ['grid', 'slider'],
    },
    {
      name: 'blocks/feeds/live-stream',
      label: 'Live stream',
      module: 'blocks/feeds',
      like: 'records/explorer/record-list',
    },
    {
      name: 'blocks/numbers/figure-row',
      label: 'Figure row',
      module: 'blocks/numbers',
    },
    {
      name: 'blocks/numbers/chart-block',
      label: 'Chart block',
      module: 'blocks/numbers',
      designs: ['line', 'bars', 'donut'],
    },
    { name: 'blocks/numbers/score', label: 'Score', module: 'blocks/numbers' },
    {
      name: 'blocks/shopfronts/shop-header',
      label: 'Shop header',
      module: 'blocks/shopfronts',
      designs: ['cover-photo', 'video', 'logo-only'],
    },
    {
      name: 'blocks/shopfronts/about-the-shop',
      label: 'About the shop',
      module: 'blocks/shopfronts',
      like: 'blocks/text/topics',
    },
    {
      name: 'blocks/shopfronts/shop-policies',
      label: 'Shop policies',
      module: 'blocks/shopfronts',
      like: 'blocks/text/topics',
    },
    {
      name: 'blocks/shopfronts/shop-hours',
      label: 'Shop hours',
      module: 'blocks/shopfronts',
      like: 'blocks/text/text-table',
    },
    {
      name: 'blocks/notices/not-found',
      label: 'Not found',
      module: 'blocks/notices',
    },
    {
      name: 'blocks/notices/maintenance',
      label: 'Maintenance',
      module: 'blocks/notices',
    },
    {
      name: 'blocks/notices/coming-soon',
      label: 'Coming soon',
      module: 'blocks/notices',
    },
    {
      name: 'blocks/notices/age-check',
      label: 'Age check',
      module: 'blocks/notices',
    },
    {
      name: 'blocks/notices/country-choice',
      label: 'Country choice',
      module: 'blocks/notices',
    },
    {
      name: 'blocks/notices/notice',
      label: 'Notice',
      module: 'blocks/notices',
    },
  ],
  widgetSettings: {
    'blocks/banners/image-banner': () =>
      import('@marketplace/blocks/banners/widget-image-banner').then(
        (m) => m.imageBannerSettings,
      ),
    'blocks/banners/promo-tile': () =>
      import('@marketplace/blocks/banners/widget-promo-tile').then(
        (m) => m.promoTileSettings,
      ),
    'blocks/banners/app-download': () =>
      import('@marketplace/blocks/banners/widget-app-download').then(
        (m) => m.appDownloadSettings,
      ),
    'blocks/heroes/search-hero': () =>
      import('@marketplace/blocks/heroes/widget-search-hero').then(
        (m) => m.searchHeroSettings,
      ),
    'blocks/heroes/video-hero': () =>
      import('@marketplace/blocks/heroes/widget-video-hero').then(
        (m) => m.videoHeroSettings,
      ),
    'blocks/heroes/slider-hero': () =>
      import('@marketplace/blocks/heroes/widget-slider-hero').then(
        (m) => m.sliderHeroSettings,
      ),
    'blocks/heroes/product-hero': () =>
      import('@marketplace/blocks/heroes/widget-product-hero').then(
        (m) => m.productHeroSettings,
      ),
    'blocks/heroes/editorial-hero': () =>
      import('@marketplace/blocks/heroes/widget-editorial-hero').then(
        (m) => m.editorialHeroSettings,
      ),
    'blocks/heroes/event-hero': () =>
      import('@marketplace/blocks/heroes/widget-event-hero').then(
        (m) => m.eventHeroSettings,
      ),
    'blocks/listings/listing-carousel': () =>
      import('@marketplace/blocks/listings/widget-listing-carousel').then(
        (m) => m.listingCarouselSettings,
      ),
    'blocks/listings/listing-grid': () =>
      import('@marketplace/blocks/listings/widget-listing-grid').then(
        (m) => m.listingGridSettings,
      ),
    'blocks/showcases/brand-wall': () =>
      import('@marketplace/blocks/showcases/widget-brand-wall').then(
        (m) => m.brandWallSettings,
      ),
    'blocks/showcases/lookbook': () =>
      import('@marketplace/blocks/showcases/widget-lookbook').then(
        (m) => m.lookbookSettings,
      ),
    'blocks/showcases/seller-grid': () =>
      import('@marketplace/blocks/showcases/widget-seller-grid').then(
        (m) => m.sellerGridSettings,
      ),
    'blocks/showcases/video-reel': () =>
      import('@marketplace/blocks/showcases/widget-video-reel').then(
        (m) => m.videoReelSettings,
      ),
    'blocks/ads/display-ad': () =>
      import('@marketplace/blocks/ads/widget-display-ad').then(
        (m) => m.displayAdSettings,
      ),
    'blocks/ads/native-ad': () =>
      import('@marketplace/blocks/ads/widget-native-ad').then(
        (m) => m.nativeAdSettings,
      ),
    'blocks/ads/interstitial': () =>
      import('@marketplace/blocks/ads/widget-interstitial').then(
        (m) => m.interstitialSettings,
      ),
    'blocks/ads/video-ad': () =>
      import('@marketplace/blocks/ads/widget-video-ad').then(
        (m) => m.videoAdSettings,
      ),
    'blocks/ads/shoppable-ad': () =>
      import('@marketplace/blocks/ads/widget-shoppable-ad').then(
        (m) => m.shoppableAdSettings,
      ),
    'blocks/media/image-block': () =>
      import('@marketplace/blocks/media/widget-image-block').then(
        (m) => m.imageBlockSettings,
      ),
    'blocks/media/gallery-block': () =>
      import('@marketplace/blocks/media/widget-gallery-block').then(
        (m) => m.galleryBlockSettings,
      ),
    'blocks/media/video-block': () =>
      import('@marketplace/blocks/media/widget-video-block').then(
        (m) => m.videoBlockSettings,
      ),
    'blocks/media/audio-block': () =>
      import('@marketplace/blocks/media/widget-audio-block').then(
        (m) => m.audioBlockSettings,
      ),
    'blocks/social-proof/testimonials': () =>
      import('@marketplace/blocks/social-proof/widget-testimonials').then(
        (m) => m.testimonialsSettings,
      ),
    'blocks/social-proof/rating-bar': () =>
      import('@marketplace/blocks/social-proof/widget-rating-bar').then(
        (m) => m.ratingBarSettings,
      ),
    'blocks/social-proof/activity-ticker': () =>
      import('@marketplace/blocks/social-proof/widget-activity-ticker').then(
        (m) => m.activityTickerSettings,
      ),
    'blocks/text/rich-text': () =>
      import('@marketplace/blocks/text/widget-rich-text').then(
        (m) => m.richTextSettings,
      ),
    'blocks/text/quote': () =>
      import('@marketplace/blocks/text/widget-quote').then(
        (m) => m.quoteSettings,
      ),
    'blocks/text/questions-and-answers-block': () =>
      import(
        '@marketplace/blocks/text/widget-questions-and-answers-block'
      ).then((m) => m.questionsAndAnswersBlockSettings),
    'blocks/text/steps': () =>
      import('@marketplace/blocks/text/widget-steps').then(
        (m) => m.stepsSettings,
      ),
    'blocks/text/text-table': () =>
      import('@marketplace/blocks/text/widget-text-table').then(
        (m) => m.textTableSettings,
      ),
    'blocks/text/contents-list': () =>
      import('@marketplace/blocks/text/widget-contents-list').then(
        (m) => m.contentsListSettings,
      ),
    'blocks/text/topics': () =>
      import('@marketplace/blocks/text/widget-topics').then(
        (m) => m.topicsSettings,
      ),
    'blocks/text/checklist': () =>
      import('@marketplace/blocks/text/widget-checklist').then(
        (m) => m.checklistSettings,
      ),
    'blocks/calls-to-action/button-row': () =>
      import('@marketplace/blocks/calls-to-action/widget-button-row').then(
        (m) => m.buttonRowSettings,
      ),
    'blocks/calls-to-action/contact-card': () =>
      import('@marketplace/blocks/calls-to-action/widget-contact-card').then(
        (m) => m.contactCardSettings,
      ),
    'blocks/calls-to-action/download-card': () =>
      import('@marketplace/blocks/calls-to-action/widget-download-card').then(
        (m) => m.downloadCardSettings,
      ),
    'blocks/questionnaires/survey': () =>
      import('@marketplace/blocks/questionnaires/widget-survey').then(
        (m) => m.surveySettings,
      ),
    'blocks/questionnaires/poll': () =>
      import('@marketplace/blocks/questionnaires/widget-poll').then(
        (m) => m.pollSettings,
      ),
    'blocks/questionnaires/enquiry': () =>
      import('@marketplace/blocks/questionnaires/widget-enquiry').then(
        (m) => m.enquirySettings,
      ),
    'blocks/places/store-locator': () =>
      import('@marketplace/blocks/places/widget-store-locator').then(
        (m) => m.storeLocatorSettings,
      ),
    'blocks/places/branch-card': () =>
      import('@marketplace/blocks/places/widget-branch-card').then(
        (m) => m.branchCardSettings,
      ),
    'blocks/feeds/social-feed': () =>
      import('@marketplace/blocks/feeds/widget-social-feed').then(
        (m) => m.socialFeedSettings,
      ),
    'blocks/numbers/figure-row': () =>
      import('@marketplace/blocks/numbers/widget-figure-row').then(
        (m) => m.figureRowSettings,
      ),
    'blocks/numbers/chart-block': () =>
      import('@marketplace/blocks/numbers/widget-chart-block').then(
        (m) => m.chartBlockSettings,
      ),
    'blocks/numbers/score': () =>
      import('@marketplace/blocks/numbers/widget-score').then(
        (m) => m.scoreSettings,
      ),
    'blocks/shopfronts/shop-header': () =>
      import('@marketplace/blocks/shopfronts/widget-shop-header').then(
        (m) => m.shopHeaderSettings,
      ),
    'blocks/notices/not-found': () =>
      import('@marketplace/blocks/notices/widget-not-found').then(
        (m) => m.notFoundSettings,
      ),
    'blocks/notices/maintenance': () =>
      import('@marketplace/blocks/notices/widget-maintenance').then(
        (m) => m.maintenanceSettings,
      ),
    'blocks/notices/coming-soon': () =>
      import('@marketplace/blocks/notices/widget-coming-soon').then(
        (m) => m.comingSoonSettings,
      ),
    'blocks/notices/age-check': () =>
      import('@marketplace/blocks/notices/widget-age-check').then(
        (m) => m.ageCheckSettings,
      ),
    'blocks/notices/country-choice': () =>
      import('@marketplace/blocks/notices/widget-country-choice').then(
        (m) => m.countryChoiceSettings,
      ),
    'blocks/notices/notice': () =>
      import('@marketplace/blocks/notices/widget-notice').then(
        (m) => m.noticeSettings,
      ),
  },
};
