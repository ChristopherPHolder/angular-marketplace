// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const blocksArea: AreaRegistration = {
  path: 'blocks',
  isForStaff: false,
  domains: [],
  load: async () => [],
  widgets: widgetsOf(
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
      ads: [
        'display-ad',
        'native-ad',
        'interstitial',
        'video-ad',
        'shoppable-ad',
      ],
      media: ['image-block', 'gallery-block', 'video-block', 'audio-block'],
      'social-proof': ['testimonials', 'rating-bar', 'activity-ticker'],
      text: [
        'rich-text',
        'quote',
        'questions-and-answers-block',
        'steps',
        'text-table',
        'contents-list',
      ],
      'calls-to-action': ['button-row', 'contact-card', 'download-card'],
      questionnaires: ['survey', 'poll', 'enquiry'],
      places: ['store-locator', 'branch-card'],
      feeds: ['activity-feed', 'social-feed', 'live-stream'],
      numbers: ['figure-row', 'chart-block'],
      shopfronts: [
        'shop-header',
        'about-the-shop',
        'shop-policies',
        'shop-hours',
      ],
      notices: [
        'not-found',
        'maintenance',
        'coming-soon',
        'age-check',
        'country-choice',
      ],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
