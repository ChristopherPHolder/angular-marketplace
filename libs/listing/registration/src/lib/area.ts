// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const listingArea: AreaRegistration = {
  path: 'listing',
  isForStaff: false,
  domains: [
    'details',
    'history',
    'questions',
    'reviews',
    'sellers',
    'pricing',
    'viewings',
    'media',
    'condition',
    'location',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'listing',
    {
      details: [
        'gallery',
        'key-facts',
        'description',
        'specifications',
        'documents',
        'share-menu',
        'listing-heading',
        'price-box',
        'way-back',
        'quick-actions',
      ],
      history: ['ownership-timeline', 'service-records'],
      questions: ['questions-and-answers', 'ask-a-question'],
      reviews: ['rating-summary', 'review-list', 'review-photos'],
      sellers: ['seller-card', 'more-from-this-seller', 'seller-badges'],
      pricing: ['price-rating', 'price-history', 'price-alert'],
      viewings: ['viewing-slots', 'viewing-reminder'],
      media: ['video-player', '360-view'],
      condition: ['condition-summary', 'inspection-badge'],
      availability: ['stock-level', 'availability-calendar'],
      variants: ['variant-picker'],
      location: ['map', 'distance'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'review.write',
      module: 'listing/reviews',
      load: () =>
        import('@marketplace/listing/reviews/data-access').then(
          (m) => m.reviewWrite,
        ),
    },
    {
      name: 'review.helped',
      module: 'listing/reviews',
      signedIn: true,
      load: () =>
        import('@marketplace/listing/reviews/data-access').then(
          (m) => m.reviewHelped,
        ),
      loadState: () =>
        import('@marketplace/listing/reviews/data-access').then(
          (m) => m.reviewHelpedState,
        ),
    },
    {
      name: 'question.helped',
      module: 'listing/questions',
      signedIn: true,
      load: () =>
        import('@marketplace/listing/questions/data-access').then(
          (m) => m.questionHelped,
        ),
      loadState: () =>
        import('@marketplace/listing/questions/data-access').then(
          (m) => m.questionHelpedState,
        ),
    },
    {
      name: 'question.ask',
      module: 'listing/questions',
      signedIn: true,
      load: () =>
        import('@marketplace/listing/questions/data-access').then(
          (m) => m.questionAsk,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
