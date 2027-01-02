// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'listing/details',
      label: 'Details',
      area: 'listing',
      about: 'One listing, with everything that helps to decide.',
      uses: ['listing/media'],
      isAlwaysOn: true,
    },
    {
      name: 'listing/history',
      label: 'History',
      area: 'listing',
      about: 'What happened to a listing before today.',
    },
    {
      name: 'listing/questions',
      label: 'Questions',
      area: 'listing',
      about: 'What buyers ask before they buy.',
    },
    {
      name: 'listing/reviews',
      label: 'Reviews',
      area: 'listing',
      about: 'What buyers say afterwards.',
    },
    {
      name: 'listing/sellers',
      label: 'Sellers',
      area: 'listing',
      about: 'Who is behind a listing.',
      isAlwaysOn: true,
    },
    {
      name: 'listing/pricing',
      label: 'Pricing',
      area: 'listing',
      about: 'Whether a price is a good one.',
    },
    {
      name: 'listing/viewings',
      label: 'Viewings',
      area: 'listing',
      about: 'Seeing it before buying it.',
      uses: ['listing/availability'],
    },
    {
      name: 'listing/media',
      label: 'Media',
      area: 'listing',
      about: 'Pictures, videos and all-round views.',
      isAlwaysOn: true,
    },
    {
      name: 'listing/condition',
      label: 'Condition',
      area: 'listing',
      about: 'What shape it is in.',
    },
    {
      name: 'listing/location',
      label: 'Location',
      area: 'listing',
      about: 'Where it is.',
    },
  ],
  pages: [
    {
      name: 'listing/details/listing-details',
      label: 'Listing details',
      module: 'listing/details',
      path: 'listing/details',
      about: 'listings',
      kind: 'details',
    },
    {
      name: 'listing/details/listing-preview',
      label: 'Listing preview',
      module: 'listing/details',
      path: 'listing/details/listing-preview',
      about: 'listings',
      kind: 'details',
    },
    {
      name: 'listing/history/listing-history',
      label: 'Listing history',
      module: 'listing/history',
      path: 'listing/history',
      kind: 'results',
    },
    {
      name: 'listing/questions/all-questions',
      label: 'All questions',
      module: 'listing/questions',
      path: 'listing/questions',
      kind: 'results',
    },
    {
      name: 'listing/reviews/all-reviews',
      label: 'All reviews',
      module: 'listing/reviews',
      path: 'listing/reviews',
      kind: 'results',
    },
    {
      name: 'listing/reviews/write-a-review',
      label: 'Write a review',
      module: 'listing/reviews',
      path: 'listing/reviews/write-a-review',
      kind: 'checkout',
    },
    {
      name: 'listing/sellers/seller-profile',
      label: 'Seller profile',
      module: 'listing/sellers',
      path: 'listing/sellers',
      about: 'sellers',
      kind: 'details',
    },
    {
      name: 'listing/sellers/seller-directory',
      label: 'Seller directory',
      module: 'listing/sellers',
      path: 'listing/sellers/seller-directory',
      kind: 'results',
    },
    {
      name: 'listing/pricing/price-guide',
      label: 'Price guide',
      module: 'listing/pricing',
      path: 'listing/pricing',
      kind: 'landing',
    },
    {
      name: 'listing/viewings/book-a-viewing',
      label: 'Book a viewing',
      module: 'listing/viewings',
      path: 'listing/viewings',
      kind: 'checkout',
    },
    {
      name: 'listing/viewings/viewing',
      label: 'Viewing',
      module: 'listing/viewings',
      path: 'listing/viewings/viewing',
      about: 'bookings',
      kind: 'details',
    },
    {
      name: 'listing/media/full-screen-gallery',
      label: 'Full screen gallery',
      module: 'listing/media',
      path: 'listing/media',
      kind: 'landing',
    },
    {
      name: 'listing/condition/condition-report',
      label: 'Condition report',
      module: 'listing/condition',
      path: 'listing/condition',
      about: 'listings',
      kind: 'details',
    },
    {
      name: 'listing/location/listing-map',
      label: 'Listing map',
      module: 'listing/location',
      path: 'listing/location',
      kind: 'landing',
    },
  ],
  widgets: [
    {
      name: 'listing/details/gallery',
      label: 'Gallery',
      module: 'listing/details',
      designs: [
        'thumbnails-beside',
        'grid',
        'full-bleed',
        'scroller',
        'one-by-one',
        'mosaic',
      ],
      onPage: { reads: ['CHOSEN_VARIANT'] },
    },
    {
      name: 'listing/details/key-facts',
      label: 'Key facts',
      module: 'listing/details',
      designs: ['icons', 'table', 'chips', 'figures', 'to-scale'],
    },
    {
      name: 'listing/details/description',
      label: 'Description',
      module: 'listing/details',
    },
    {
      name: 'listing/details/specifications',
      label: 'Specifications',
      module: 'listing/details',
      designs: ['table', 'accordion', 'checklist'],
    },
    {
      name: 'listing/details/documents',
      label: 'Documents',
      module: 'listing/details',
      designs: ['table', 'timeline'],
    },
    {
      name: 'listing/details/share-menu',
      label: 'Share menu',
      module: 'listing/details',
    },
    {
      name: 'listing/details/listing-heading',
      label: 'Listing heading',
      module: 'listing/details',
      designs: ['plain', 'in-a-band', 'large'],
    },
    {
      name: 'listing/details/price-box',
      label: 'Price box',
      module: 'listing/details',
      designs: ['in-a-box', 'plain'],
    },
    {
      name: 'listing/details/way-back',
      label: 'Way back',
      module: 'listing/details',
    },
    {
      name: 'listing/details/quick-actions',
      label: 'Quick actions',
      module: 'listing/details',
    },
    {
      name: 'listing/history/ownership-timeline',
      label: 'Ownership timeline',
      module: 'listing/history',
      designs: ['table', 'timeline'],
    },
    {
      name: 'listing/history/service-records',
      label: 'Service records',
      module: 'listing/history',
      designs: ['table', 'timeline'],
    },
    {
      name: 'listing/questions/questions-and-answers',
      label: 'Questions and answers',
      module: 'listing/questions',
      designs: ['rows', 'carousel'],
    },
    {
      name: 'listing/questions/ask-a-question',
      label: 'Ask a question',
      module: 'listing/questions',
    },
    {
      name: 'listing/reviews/rating-summary',
      label: 'Rating summary',
      module: 'listing/reviews',
      designs: ['stars', 'breakdown'],
    },
    {
      name: 'listing/reviews/review-list',
      label: 'Review list',
      module: 'listing/reviews',
      designs: ['cards', 'with-photos'],
    },
    {
      name: 'listing/reviews/review-photos',
      label: 'Review photos',
      module: 'listing/reviews',
      designs: ['strip', 'mosaic'],
    },
    {
      name: 'listing/sellers/seller-card',
      label: 'Seller card',
      module: 'listing/sellers',
      designs: ['detailed', 'banner', 'contact-box', 'centred', 'form', 'bar'],
    },
    {
      name: 'listing/sellers/more-from-this-seller',
      label: 'More from this seller',
      module: 'listing/sellers',
      designs: ['rows', 'carousel', 'grid'],
    },
    {
      name: 'listing/sellers/seller-badges',
      label: 'Seller badges',
      module: 'listing/sellers',
      designs: ['chips', 'columns'],
    },
    {
      name: 'listing/pricing/price-rating',
      label: 'Price rating',
      module: 'listing/pricing',
      designs: ['steps', 'dial'],
    },
    {
      name: 'listing/pricing/price-history',
      label: 'Price history',
      module: 'listing/pricing',
    },
    {
      name: 'listing/pricing/price-alert',
      label: 'Price alert',
      module: 'listing/pricing',
    },
    {
      name: 'listing/viewings/viewing-slots',
      label: 'Viewing slots',
      module: 'listing/viewings',
    },
    {
      name: 'listing/viewings/viewing-reminder',
      label: 'Viewing reminder',
      module: 'listing/viewings',
    },
    {
      name: 'listing/media/video-player',
      label: 'Video player',
      module: 'listing/media',
    },
    {
      name: 'listing/media/360-view',
      label: '360 view',
      module: 'listing/media',
    },
    {
      name: 'listing/condition/condition-summary',
      label: 'Condition summary',
      module: 'listing/condition',
      designs: ['steps', 'dial'],
    },
    {
      name: 'listing/condition/inspection-badge',
      label: 'Inspection badge',
      module: 'listing/condition',
    },
    {
      name: 'listing/availability/stock-level',
      label: 'Stock level',
      module: 'listing/availability',
      designs: ['steps', 'dial'],
      onPage: { reads: ['CHOSEN_VARIANT'] },
    },
    {
      name: 'listing/availability/availability-calendar',
      label: 'Availability calendar',
      module: 'listing/availability',
    },
    {
      name: 'listing/variants/variant-picker',
      label: 'Variant picker',
      module: 'listing/variants',
      designs: ['buttons', 'swatches', 'images', 'matrix'],
      onPage: { shares: ['CHOSEN_VARIANT'] },
    },
    { name: 'listing/location/map', label: 'Map', module: 'listing/location' },
    {
      name: 'listing/location/distance',
      label: 'Distance',
      module: 'listing/location',
    },
  ],
  widgetSettings: {
    'listing/details/gallery': () =>
      import('@marketplace/listing/details/widget-gallery').then(
        (m) => m.gallerySettings,
      ),
    'listing/details/key-facts': () =>
      import('@marketplace/listing/details/widget-key-facts').then(
        (m) => m.keyFactsSettings,
      ),
    'listing/details/description': () =>
      import('@marketplace/listing/details/widget-description').then(
        (m) => m.descriptionSettings,
      ),
    'listing/details/specifications': () =>
      import('@marketplace/listing/details/widget-specifications').then(
        (m) => m.specificationsSettings,
      ),
    'listing/details/documents': () =>
      import('@marketplace/listing/details/widget-documents').then(
        (m) => m.documentsSettings,
      ),
    'listing/details/share-menu': () =>
      import('@marketplace/listing/details/widget-share-menu').then(
        (m) => m.shareMenuSettings,
      ),
    'listing/history/ownership-timeline': () =>
      import('@marketplace/listing/history/widget-ownership-timeline').then(
        (m) => m.ownershipTimelineSettings,
      ),
    'listing/history/service-records': () =>
      import('@marketplace/listing/history/widget-service-records').then(
        (m) => m.serviceRecordsSettings,
      ),
    'listing/questions/questions-and-answers': () =>
      import(
        '@marketplace/listing/questions/widget-questions-and-answers'
      ).then((m) => m.questionsAndAnswersSettings),
    'listing/questions/ask-a-question': () =>
      import('@marketplace/listing/questions/widget-ask-a-question').then(
        (m) => m.askAQuestionSettings,
      ),
    'listing/reviews/rating-summary': () =>
      import('@marketplace/listing/reviews/widget-rating-summary').then(
        (m) => m.ratingSummarySettings,
      ),
    'listing/reviews/review-list': () =>
      import('@marketplace/listing/reviews/widget-review-list').then(
        (m) => m.reviewListSettings,
      ),
    'listing/reviews/review-photos': () =>
      import('@marketplace/listing/reviews/widget-review-photos').then(
        (m) => m.reviewPhotosSettings,
      ),
    'listing/sellers/seller-card': () =>
      import('@marketplace/listing/sellers/widget-seller-card').then(
        (m) => m.sellerCardSettings,
      ),
    'listing/sellers/more-from-this-seller': () =>
      import('@marketplace/listing/sellers/widget-more-from-this-seller').then(
        (m) => m.moreFromThisSellerSettings,
      ),
    'listing/sellers/seller-badges': () =>
      import('@marketplace/listing/sellers/widget-seller-badges').then(
        (m) => m.sellerBadgesSettings,
      ),
    'listing/pricing/price-rating': () =>
      import('@marketplace/listing/pricing/widget-price-rating').then(
        (m) => m.priceRatingSettings,
      ),
    'listing/pricing/price-history': () =>
      import('@marketplace/listing/pricing/widget-price-history').then(
        (m) => m.priceHistorySettings,
      ),
    'listing/pricing/price-alert': () =>
      import('@marketplace/listing/pricing/widget-price-alert').then(
        (m) => m.priceAlertSettings,
      ),
    'listing/viewings/viewing-slots': () =>
      import('@marketplace/listing/viewings/widget-viewing-slots').then(
        (m) => m.viewingSlotsSettings,
      ),
    'listing/viewings/viewing-reminder': () =>
      import('@marketplace/listing/viewings/widget-viewing-reminder').then(
        (m) => m.viewingReminderSettings,
      ),
    'listing/media/video-player': () =>
      import('@marketplace/listing/media/widget-video-player').then(
        (m) => m.videoPlayerSettings,
      ),
    'listing/media/360-view': () =>
      import('@marketplace/listing/media/widget-360-view').then(
        (m) => m.view360Settings,
      ),
    'listing/condition/condition-summary': () =>
      import('@marketplace/listing/condition/widget-condition-summary').then(
        (m) => m.conditionSummarySettings,
      ),
    'listing/condition/inspection-badge': () =>
      import('@marketplace/listing/condition/widget-inspection-badge').then(
        (m) => m.inspectionBadgeSettings,
      ),
    'listing/availability/stock-level': () =>
      import('@marketplace/listing/availability/widget-stock-level').then(
        (m) => m.stockLevelSettings,
      ),
    'listing/availability/availability-calendar': () =>
      import(
        '@marketplace/listing/availability/widget-availability-calendar'
      ).then((m) => m.availabilityCalendarSettings),
    'listing/variants/variant-picker': () =>
      import('@marketplace/listing/variants/widget-variant-picker').then(
        (m) => m.variantPickerSettings,
      ),
    'listing/location/map': () =>
      import('@marketplace/listing/location/widget-map').then(
        (m) => m.mapSettings,
      ),
    'listing/location/distance': () =>
      import('@marketplace/listing/location/widget-distance').then(
        (m) => m.distanceSettings,
      ),
  },
};
