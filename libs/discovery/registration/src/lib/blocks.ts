// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'discovery/landing',
      label: 'Landing',
      area: 'discovery',
      about: 'What people see first in a market.',
      isAlwaysOn: true,
    },
    {
      name: 'discovery/categories',
      label: 'Categories',
      area: 'discovery',
      about: 'The way a market sorts what it has.',
    },
    {
      name: 'discovery/collections',
      label: 'Collections',
      area: 'discovery',
      about: 'Listings somebody put together with care.',
    },
    {
      name: 'discovery/recommendations',
      label: 'Recommendations',
      area: 'discovery',
      about: 'What might suit somebody, from what they looked at.',
    },
    {
      name: 'discovery/guides',
      label: 'Guides',
      area: 'discovery',
      about: 'Advice that helps people choose.',
    },
    {
      name: 'discovery/saved',
      label: 'Saved',
      area: 'discovery',
      about: 'What somebody wants to find again.',
    },
    {
      name: 'discovery/compare',
      label: 'Compare',
      area: 'discovery',
      about: 'A few listings side by side.',
    },
    {
      name: 'discovery/deals',
      label: 'Deals',
      area: 'discovery',
      about: 'What costs less than it did.',
    },
    {
      name: 'discovery/trends',
      label: 'Trends',
      area: 'discovery',
      about: 'What people look for right now.',
      uses: ['discovery/categories'],
    },
    {
      name: 'discovery/events',
      label: 'Events',
      area: 'discovery',
      about: 'What happens where people meet.',
    },
  ],
  pages: [
    {
      name: 'discovery/landing/landing',
      label: 'Landing',
      module: 'discovery/landing',
      path: '',
      kind: 'landing',
    },
    {
      name: 'discovery/categories/category-index',
      label: 'Category index',
      module: 'discovery/categories',
      path: 'discovery/categories',
      kind: 'results',
    },
    {
      name: 'discovery/categories/category',
      label: 'Category',
      module: 'discovery/categories',
      path: 'discovery/categories/category',
      about: 'categories',
      kind: 'results',
    },
    {
      name: 'discovery/collections/collection-index',
      label: 'Collection index',
      module: 'discovery/collections',
      path: 'discovery/collections',
      kind: 'results',
    },
    {
      name: 'discovery/collections/collection',
      label: 'Collection',
      module: 'discovery/collections',
      path: 'discovery/collections/collection',
      about: 'collections',
      kind: 'results',
    },
    {
      name: 'discovery/recommendations/picked-for-you',
      label: 'Picked for you',
      module: 'discovery/recommendations',
      path: 'discovery/recommendations',
      kind: 'landing',
    },
    {
      name: 'discovery/recommendations/looked-at',
      label: 'Looked at',
      module: 'discovery/recommendations',
      path: 'discovery/recommendations/looked-at',
      kind: 'landing',
    },
    {
      name: 'discovery/guides/guide-index',
      label: 'Guide index',
      module: 'discovery/guides',
      path: 'discovery/guides',
      kind: 'results',
    },
    {
      name: 'discovery/guides/guide',
      label: 'Guide',
      module: 'discovery/guides',
      path: 'discovery/guides/guide',
      about: 'guides',
      kind: 'details',
    },
    {
      name: 'discovery/guides/guide-topic',
      label: 'Guide topic',
      module: 'discovery/guides',
      path: 'discovery/guides/guide-topic',
      about: 'guides',
      kind: 'details',
    },
    {
      name: 'discovery/saved/favourites',
      label: 'Favourites',
      module: 'discovery/saved',
      path: 'discovery/saved',
      kind: 'results',
    },
    {
      name: 'discovery/saved/saved-sellers',
      label: 'Saved sellers',
      module: 'discovery/saved',
      path: 'discovery/saved/saved-sellers',
      kind: 'results',
    },
    {
      name: 'discovery/compare/compare',
      label: 'Compare',
      module: 'discovery/compare',
      path: 'discovery/compare',
      kind: 'landing',
    },
    {
      name: 'discovery/deals/deals',
      label: 'Deals',
      module: 'discovery/deals',
      path: 'discovery/deals',
      kind: 'results',
    },
    {
      name: 'discovery/trends/trends',
      label: 'Trends',
      module: 'discovery/trends',
      path: 'discovery/trends',
      kind: 'results',
    },
    {
      name: 'discovery/events/event-calendar',
      label: 'Event calendar',
      module: 'discovery/events',
      path: 'discovery/events',
      kind: 'landing',
    },
    {
      name: 'discovery/events/event',
      label: 'Event',
      module: 'discovery/events',
      path: 'discovery/events/event',
      about: 'guides',
      kind: 'details',
    },
  ],
  widgets: [
    {
      name: 'discovery/landing/trust-strip',
      label: 'Trust strip',
      module: 'discovery/landing',
      like: 'blocks/text/topics',
    },
    {
      name: 'discovery/landing/market-highlights',
      label: 'Market highlights',
      module: 'discovery/landing',
    },
    {
      name: 'discovery/landing/newsletter-signup',
      label: 'Newsletter signup',
      module: 'discovery/landing',
    },
    {
      name: 'discovery/categories/category-menu',
      label: 'Category menu',
      module: 'discovery/categories',
      designs: ['tree', 'tiles'],
    },
    {
      name: 'discovery/categories/category-grid',
      label: 'Category grid',
      module: 'discovery/categories',
      designs: ['equal', 'circles', 'picture-card'],
    },
    {
      name: 'discovery/categories/breadcrumbs',
      label: 'Breadcrumbs',
      module: 'discovery/categories',
    },
    {
      name: 'discovery/collections/collection-carousel',
      label: 'Collection carousel',
      module: 'discovery/collections',
      designs: ['cards', 'covers'],
    },
    {
      name: 'discovery/collections/collection-grid',
      label: 'Collection grid',
      module: 'discovery/collections',
      designs: ['covers', 'rows'],
    },
    {
      name: 'discovery/recommendations/similar-listings',
      label: 'Similar listings',
      module: 'discovery/recommendations',
      designs: ['carousel', 'grid'],
    },
    {
      name: 'discovery/recommendations/recently-viewed',
      label: 'Recently viewed',
      module: 'discovery/recommendations',
      designs: ['rows', 'carousel', 'picture-card'],
    },
    {
      name: 'discovery/recommendations/because-you-looked',
      label: 'Because you looked',
      module: 'discovery/recommendations',
      designs: ['carousel', 'grid', 'picture-card'],
    },
    {
      name: 'discovery/recommendations/picked-for-you',
      label: 'Picked for you',
      module: 'discovery/recommendations',
      designs: ['grid', 'carousel', 'picture-card'],
    },
    {
      name: 'discovery/recommendations/bought-together',
      label: 'Bought together',
      module: 'discovery/recommendations',
      designs: ['equation', 'list'],
      onPage: { reads: ['CHOSEN_VARIANT'] },
    },
    {
      name: 'discovery/recommendations/picked-for-your-group',
      label: 'Picked for your group',
      module: 'discovery/recommendations',
    },
    {
      name: 'discovery/guides/guide-teaser',
      label: 'Guide teaser',
      module: 'discovery/guides',
    },
    {
      name: 'discovery/guides/related-guides',
      label: 'Related guides',
      module: 'discovery/guides',
      designs: ['rows', 'carousel', 'magazine', 'panel'],
    },
    {
      name: 'discovery/guides/guide-finder',
      label: 'Guide finder',
      module: 'discovery/guides',
    },
    {
      name: 'discovery/guides/guide-article',
      label: 'Guide article',
      module: 'discovery/guides',
    },
    {
      name: 'discovery/guides/guide-comments',
      label: 'Guide comments',
      module: 'discovery/guides',
    },
    {
      name: 'discovery/guides/guide-tags',
      label: 'Guide tags',
      module: 'discovery/guides',
      designs: ['rows', 'carousel'],
    },
    {
      name: 'discovery/saved/favourites-strip',
      label: 'Favourites strip',
      module: 'discovery/saved',
      designs: ['rows', 'carousel', 'picture-card'],
    },
    {
      name: 'discovery/compare/compare-tray',
      label: 'Compare tray',
      module: 'discovery/compare',
    },
    {
      name: 'discovery/deals/deal-of-the-day',
      label: 'Deal of the day',
      module: 'discovery/deals',
      designs: ['hero', 'tile', 'picture-card'],
    },
    {
      name: 'discovery/deals/deal-countdown',
      label: 'Deal countdown',
      module: 'discovery/deals',
    },
    {
      name: 'discovery/trends/trending-now',
      label: 'Trending now',
      module: 'discovery/trends',
      designs: ['rows', 'carousel'],
    },
    {
      name: 'discovery/trends/price-index',
      label: 'Price index',
      module: 'discovery/trends',
      like: 'blocks/numbers/chart-block',
    },
    {
      name: 'discovery/events/upcoming-events',
      label: 'Upcoming events',
      module: 'discovery/events',
      designs: ['rows', 'carousel'],
    },
  ],
  widgetSettings: {
    'discovery/landing/market-highlights': () =>
      import('@marketplace/discovery/landing/widget-market-highlights').then(
        (m) => m.marketHighlightsSettings,
      ),
    'discovery/landing/newsletter-signup': () =>
      import('@marketplace/discovery/landing/widget-newsletter-signup').then(
        (m) => m.newsletterSignupSettings,
      ),
    'discovery/categories/category-menu': () =>
      import('@marketplace/discovery/categories/widget-category-menu').then(
        (m) => m.categoryMenuSettings,
      ),
    'discovery/categories/category-grid': () =>
      import('@marketplace/discovery/categories/widget-category-grid').then(
        (m) => m.categoryGridSettings,
      ),
    'discovery/categories/breadcrumbs': () =>
      import('@marketplace/discovery/categories/widget-breadcrumbs').then(
        (m) => m.breadcrumbsSettings,
      ),
    'discovery/collections/collection-carousel': () =>
      import(
        '@marketplace/discovery/collections/widget-collection-carousel'
      ).then((m) => m.collectionCarouselSettings),
    'discovery/collections/collection-grid': () =>
      import('@marketplace/discovery/collections/widget-collection-grid').then(
        (m) => m.collectionGridSettings,
      ),
    'discovery/recommendations/similar-listings': () =>
      import(
        '@marketplace/discovery/recommendations/widget-similar-listings'
      ).then((m) => m.similarListingsSettings),
    'discovery/recommendations/recently-viewed': () =>
      import(
        '@marketplace/discovery/recommendations/widget-recently-viewed'
      ).then((m) => m.recentlyViewedSettings),
    'discovery/recommendations/because-you-looked': () =>
      import(
        '@marketplace/discovery/recommendations/widget-because-you-looked'
      ).then((m) => m.becauseYouLookedSettings),
    'discovery/recommendations/picked-for-you': () =>
      import(
        '@marketplace/discovery/recommendations/widget-picked-for-you'
      ).then((m) => m.pickedForYouSettings),
    'discovery/recommendations/bought-together': () =>
      import(
        '@marketplace/discovery/recommendations/widget-bought-together'
      ).then((m) => m.boughtTogetherSettings),
    'discovery/recommendations/picked-for-your-group': () =>
      import(
        '@marketplace/discovery/recommendations/widget-picked-for-your-group'
      ).then((m) => m.pickedForYourGroupSettings),
    'discovery/guides/guide-teaser': () =>
      import('@marketplace/discovery/guides/widget-guide-teaser').then(
        (m) => m.guideTeaserSettings,
      ),
    'discovery/guides/related-guides': () =>
      import('@marketplace/discovery/guides/widget-related-guides').then(
        (m) => m.relatedGuidesSettings,
      ),
    'discovery/saved/favourites-strip': () =>
      import('@marketplace/discovery/saved/widget-favourites-strip').then(
        (m) => m.favouritesStripSettings,
      ),
    'discovery/compare/compare-tray': () =>
      import('@marketplace/discovery/compare/widget-compare-tray').then(
        (m) => m.compareTraySettings,
      ),
    'discovery/deals/deal-of-the-day': () =>
      import('@marketplace/discovery/deals/widget-deal-of-the-day').then(
        (m) => m.dealOfTheDaySettings,
      ),
    'discovery/deals/deal-countdown': () =>
      import('@marketplace/discovery/deals/widget-deal-countdown').then(
        (m) => m.dealCountdownSettings,
      ),
    'discovery/trends/trending-now': () =>
      import('@marketplace/discovery/trends/widget-trending-now').then(
        (m) => m.trendingNowSettings,
      ),
    'discovery/events/upcoming-events': () =>
      import('@marketplace/discovery/events/widget-upcoming-events').then(
        (m) => m.upcomingEventsSettings,
      ),
  },
};
