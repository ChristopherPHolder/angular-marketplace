// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const searchArea: AreaRegistration = {
  path: 'search',
  isForStaff: false,
  domains: [
    'results',
    'query',
    'filters',
    'map-search',
    'photo-search',
    'chat-search',
    'guided-search',
    'number-search',
    'saved-searches',
    'wanted',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'search',
    {
      results: [
        'result-list',
        'result-map',
        'result-gallery',
        'sort-menu',
        'result-grid',
        'result-calendar',
        'result-comparison',
        'grouped-results',
        'no-results',
        'search-trail',
      ],
      query: [
        'search-bar',
        'suggestions',
        'recent-searches',
        'spelling-correction',
      ],
      filters: [
        'filter-panel',
        'active-filters',
        'quick-filters',
        'answer-links',
        'price-histogram',
      ],
      'map-search': ['draw-an-area', 'nearby-listings', 'location-picker'],
      'photo-search': ['photo-search-button'],
      'voice-search': ['voice-search-button'],
      'chat-search': ['search-chat'],
      'guided-search': ['finder-teaser'],
      'number-search': ['number-field'],
      'saved-searches': ['save-this-search', 'new-matches'],
      wanted: ['wanted-card'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [
    {
      name: 'search.save',
      module: 'search/saved-searches',
      signedIn: true,
      load: () =>
        import('@marketplace/search/saved-searches/data-access').then(
          (m) => m.searchSave,
        ),
      loadState: () =>
        import('@marketplace/search/saved-searches/data-access').then(
          (m) => m.searchSaveState,
        ),
    },
  ],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
