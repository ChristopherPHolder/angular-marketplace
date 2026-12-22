// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetDefinition } from '@marketplace/core/widgets/util';
import { widgetsOf } from '../widgets/widgets-of';

export const widgets: readonly WidgetDefinition[] = [
  ...widgetsOf(
    'discovery',
    {
      landing: ['trust-strip', 'market-highlights', 'newsletter-signup'],
      categories: ['category-menu', 'category-grid', 'breadcrumbs'],
      collections: ['collection-carousel', 'collection-grid'],
      recommendations: [
        'similar-listings',
        'recently-viewed',
        'bought-together',
      ],
      guides: ['guide-teaser', 'related-guides'],
      saved: ['favourites-strip'],
      compare: ['compare-tray'],
      deals: ['deal-of-the-day', 'deal-countdown'],
      trends: ['trending-now', 'price-index'],
      events: ['upcoming-events'],
    },
    () => import('./widgets/discovery').then((m) => m.loads),
  ),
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
      banners: ['image-banner', 'promo-tile', 'app-download'],
      heroes: [
        'search-hero',
        'video-hero',
        'slider-hero',
        'product-hero',
        'editorial-hero',
        'event-hero',
      ],
      listings: ['listing-carousel', 'listing-grid'],
      showcases: ['brand-wall', 'lookbook', 'seller-grid', 'video-reel'],
    },
    () => import('./widgets/blocks').then((m) => m.loads),
  ),
  ...widgetsOf(
    'studio',
    {
      themes: ['theme-preview'],
      layouts: ['layout-preview', 'screen-size-preview'],
      'widget-library': ['widget-picker'],
      texts: ['missing-translations'],
      publishing: ['unpublished-changes'],
      modules: ['module-status'],
    },
    () => import('./widgets/studio').then((m) => m.loads),
  ),
];
