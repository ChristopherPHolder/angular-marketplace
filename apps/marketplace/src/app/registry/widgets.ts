// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetDefinition } from '@marketplace/core/widgets/util';
import { widgetsOf } from '../widgets/widgets-of';

export const widgets: readonly WidgetDefinition[] = [
  ...widgetsOf(
    'listing',
    {
      details: [
        'gallery',
        'key-facts',
        'description',
        'specifications',
        'documents',
        'share-menu',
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
    () => import('./widgets/listing').then((m) => m.loads),
  ),
  ...widgetsOf(
    'blocks',
    {
      banners: [
        'announcement-strip',
        'image-banner',
        'promo-tile',
        'sticky-banner',
        'category-banner',
        'app-download',
        'sign-in-nudge',
      ],
    },
    () => import('./widgets/blocks').then((m) => m.loads),
  ),
  ...widgetsOf('studio', { themes: ['theme-preview'] }, () =>
    import('./widgets/studio').then((m) => m.loads),
  ),
];
