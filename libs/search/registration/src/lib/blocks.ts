// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'search/results',
      label: 'Results',
      area: 'search',
      about: 'What was found.',
      uses: ['search/query', 'search/filters'],
      isAlwaysOn: true,
    },
    {
      name: 'search/query',
      label: 'Query',
      area: 'search',
      about: 'What somebody asks for.',
      isAlwaysOn: true,
    },
    {
      name: 'search/filters',
      label: 'Filters',
      area: 'search',
      about: 'How a search gets narrower.',
      isAlwaysOn: true,
    },
    {
      name: 'search/map-search',
      label: 'Map search',
      area: 'search',
      about: 'Searching by place.',
      uses: ['search/filters'],
    },
    {
      name: 'search/photo-search',
      label: 'Photo search',
      area: 'search',
      about: 'Searching with a picture.',
      uses: ['search/query'],
    },
    {
      name: 'search/chat-search',
      label: 'Chat search',
      area: 'search',
      about: 'Searching in a conversation.',
      uses: ['search/query', 'search/filters'],
    },
    {
      name: 'search/guided-search',
      label: 'Guided search',
      area: 'search',
      about: 'A few questions instead of a search field.',
      uses: ['search/filters'],
    },
    {
      name: 'search/number-search',
      label: 'Number search',
      area: 'search',
      about: 'Finding one thing by its number.',
    },
    {
      name: 'search/saved-searches',
      label: 'Saved searches',
      area: 'search',
      about: 'Searches that go on by themselves.',
      uses: ['search/query', 'search/filters'],
    },
    {
      name: 'search/wanted',
      label: 'Wanted',
      area: 'search',
      about: 'What people are looking for themselves.',
    },
  ],
  pages: [
    {
      name: 'search/results/results',
      label: 'Results',
      module: 'search/results',
      path: 'search/results',
      kind: 'results',
    },
    {
      name: 'search/query/advanced-search',
      label: 'Advanced search',
      module: 'search/query',
      path: 'search/query',
      kind: 'checkout',
    },
    {
      name: 'search/filters/all-filters',
      label: 'All filters',
      module: 'search/filters',
      path: 'search/filters',
      kind: 'results',
    },
    {
      name: 'search/map-search/search-on-a-map',
      label: 'Search on a map',
      module: 'search/map-search',
      path: 'search/map-search',
      kind: 'landing',
    },
    {
      name: 'search/photo-search/search-by-photo',
      label: 'Search by photo',
      module: 'search/photo-search',
      path: 'search/photo-search',
      kind: 'checkout',
    },
    {
      name: 'search/chat-search/describe-what-you-want',
      label: 'Describe what you want',
      module: 'search/chat-search',
      path: 'search/chat-search',
      kind: 'checkout',
    },
    {
      name: 'search/guided-search/help-me-choose',
      label: 'Help me choose',
      module: 'search/guided-search',
      path: 'search/guided-search',
      kind: 'checkout',
    },
    {
      name: 'search/number-search/look-up-by-number',
      label: 'Look up by number',
      module: 'search/number-search',
      path: 'search/number-search',
      kind: 'checkout',
    },
    {
      name: 'search/saved-searches/saved-searches',
      label: 'Saved searches',
      module: 'search/saved-searches',
      path: 'search/saved-searches',
      kind: 'landing',
    },
    {
      name: 'search/wanted/wanted-ads',
      label: 'Wanted ads',
      module: 'search/wanted',
      path: 'search/wanted',
      kind: 'results',
    },
    {
      name: 'search/wanted/wanted-ad',
      label: 'Wanted ad',
      module: 'search/wanted',
      path: 'search/wanted/wanted-ad',
      about: 'listings',
      kind: 'details',
    },
    {
      name: 'search/wanted/post-a-wanted-ad',
      label: 'Post a wanted ad',
      module: 'search/wanted',
      path: 'search/wanted/post-a-wanted-ad',
      kind: 'checkout',
    },
  ],
  widgets: [
    {
      name: 'search/results/result-list',
      label: 'Result list',
      module: 'search/results',
      designs: ['rows', 'detailed-rows', 'table'],
    },
    {
      name: 'search/results/result-map',
      label: 'Result map',
      module: 'search/results',
      designs: ['split', 'full-screen', 'beside-a-list'],
    },
    {
      name: 'search/results/result-gallery',
      label: 'Result gallery',
      module: 'search/results',
      designs: ['swipe-deck', 'wall'],
    },
    {
      name: 'search/results/sort-menu',
      label: 'Sort menu',
      module: 'search/results',
      onPage: { shares: ['RESULT_LOOK'] },
    },
    {
      name: 'search/results/result-grid',
      label: 'Result grid',
      module: 'search/results',
      designs: ['small-tiles', 'large-tiles', 'masonry'],
      onPage: { reads: ['RESULT_LOOK'] },
    },
    {
      name: 'search/results/result-calendar',
      label: 'Result calendar',
      module: 'search/results',
      designs: ['month', 'agenda'],
    },
    {
      name: 'search/results/result-comparison',
      label: 'Result comparison',
      module: 'search/results',
    },
    {
      name: 'search/results/grouped-results',
      label: 'Grouped results',
      module: 'search/results',
    },
    {
      name: 'search/results/no-results',
      label: 'No results',
      module: 'search/results',
    },
    {
      name: 'search/results/search-trail',
      label: 'Search trail',
      module: 'search/results',
    },
    {
      name: 'search/query/search-bar',
      label: 'Search bar',
      module: 'search/query',
      designs: ['simple', 'with-category', 'with-place-and-dates'],
    },
    {
      name: 'search/query/suggestions',
      label: 'Suggestions',
      module: 'search/query',
      designs: ['text', 'with-images'],
    },
    {
      name: 'search/query/recent-searches',
      label: 'Recent searches',
      module: 'search/query',
    },
    {
      name: 'search/query/spelling-correction',
      label: 'Spelling correction',
      module: 'search/query',
    },
    {
      name: 'search/filters/filter-panel',
      label: 'Filter panel',
      module: 'search/filters',
      designs: ['sidebar', 'top-bar'],
    },
    {
      name: 'search/filters/active-filters',
      label: 'Active filters',
      module: 'search/filters',
    },
    {
      name: 'search/filters/quick-filters',
      label: 'Quick filters',
      module: 'search/filters',
      designs: ['chips', 'list', 'tiles'],
    },
    {
      name: 'search/filters/answer-links',
      label: 'Answer links',
      module: 'search/filters',
      designs: ['rows', 'words'],
    },
    {
      name: 'search/filters/price-histogram',
      label: 'Price histogram',
      module: 'search/filters',
    },
    {
      name: 'search/map-search/draw-an-area',
      label: 'Draw an area',
      module: 'search/map-search',
    },
    {
      name: 'search/map-search/nearby-listings',
      label: 'Nearby listings',
      module: 'search/map-search',
    },
    {
      name: 'search/map-search/location-picker',
      label: 'Location picker',
      module: 'search/map-search',
    },
    {
      name: 'search/photo-search/photo-search-button',
      label: 'Photo search button',
      module: 'search/photo-search',
    },
    {
      name: 'search/voice-search/voice-search-button',
      label: 'Voice search button',
      module: 'search/voice-search',
    },
    {
      name: 'search/chat-search/search-chat',
      label: 'Search chat',
      module: 'search/chat-search',
    },
    {
      name: 'search/guided-search/finder-teaser',
      label: 'Finder teaser',
      module: 'search/guided-search',
    },
    {
      name: 'search/number-search/number-field',
      label: 'Number field',
      module: 'search/number-search',
    },
    {
      name: 'search/saved-searches/save-this-search',
      label: 'Save this search',
      module: 'search/saved-searches',
    },
    {
      name: 'search/saved-searches/new-matches',
      label: 'New matches',
      module: 'search/saved-searches',
      designs: ['rows', 'carousel'],
    },
    {
      name: 'search/wanted/wanted-card',
      label: 'Wanted card',
      module: 'search/wanted',
    },
  ],
  widgetSettings: {
    'search/results/result-list': () =>
      import('@marketplace/search/results/widget-result-list').then(
        (m) => m.resultListSettings,
      ),
    'search/results/result-map': () =>
      import('@marketplace/search/results/widget-result-map').then(
        (m) => m.resultMapSettings,
      ),
    'search/results/result-gallery': () =>
      import('@marketplace/search/results/widget-result-gallery').then(
        (m) => m.resultGallerySettings,
      ),
    'search/results/sort-menu': () =>
      import('@marketplace/search/results/widget-sort-menu').then(
        (m) => m.sortMenuSettings,
      ),
    'search/results/result-grid': () =>
      import('@marketplace/search/results/widget-result-grid').then(
        (m) => m.resultGridSettings,
      ),
    'search/results/result-calendar': () =>
      import('@marketplace/search/results/widget-result-calendar').then(
        (m) => m.resultCalendarSettings,
      ),
    'search/results/result-comparison': () =>
      import('@marketplace/search/results/widget-result-comparison').then(
        (m) => m.resultComparisonSettings,
      ),
    'search/results/grouped-results': () =>
      import('@marketplace/search/results/widget-grouped-results').then(
        (m) => m.groupedResultsSettings,
      ),
    'search/results/no-results': () =>
      import('@marketplace/search/results/widget-no-results').then(
        (m) => m.noResultsSettings,
      ),
    'search/query/search-bar': () =>
      import('@marketplace/search/query/widget-search-bar').then(
        (m) => m.searchBarSettings,
      ),
    'search/query/suggestions': () =>
      import('@marketplace/search/query/widget-suggestions').then(
        (m) => m.suggestionsSettings,
      ),
    'search/query/recent-searches': () =>
      import('@marketplace/search/query/widget-recent-searches').then(
        (m) => m.recentSearchesSettings,
      ),
    'search/query/spelling-correction': () =>
      import('@marketplace/search/query/widget-spelling-correction').then(
        (m) => m.spellingCorrectionSettings,
      ),
    'search/filters/filter-panel': () =>
      import('@marketplace/search/filters/widget-filter-panel').then(
        (m) => m.filterPanelSettings,
      ),
    'search/filters/active-filters': () =>
      import('@marketplace/search/filters/widget-active-filters').then(
        (m) => m.activeFiltersSettings,
      ),
    'search/filters/quick-filters': () =>
      import('@marketplace/search/filters/widget-quick-filters').then(
        (m) => m.quickFiltersSettings,
      ),
    'search/filters/answer-links': () =>
      import('@marketplace/search/filters/widget-answer-links').then(
        (m) => m.answerLinksSettings,
      ),
    'search/filters/price-histogram': () =>
      import('@marketplace/search/filters/widget-price-histogram').then(
        (m) => m.priceHistogramSettings,
      ),
    'search/map-search/draw-an-area': () =>
      import('@marketplace/search/map-search/widget-draw-an-area').then(
        (m) => m.drawAnAreaSettings,
      ),
    'search/map-search/nearby-listings': () =>
      import('@marketplace/search/map-search/widget-nearby-listings').then(
        (m) => m.nearbyListingsSettings,
      ),
    'search/map-search/location-picker': () =>
      import('@marketplace/search/map-search/widget-location-picker').then(
        (m) => m.locationPickerSettings,
      ),
    'search/photo-search/photo-search-button': () =>
      import(
        '@marketplace/search/photo-search/widget-photo-search-button'
      ).then((m) => m.photoSearchButtonSettings),
    'search/voice-search/voice-search-button': () =>
      import(
        '@marketplace/search/voice-search/widget-voice-search-button'
      ).then((m) => m.voiceSearchButtonSettings),
    'search/chat-search/search-chat': () =>
      import('@marketplace/search/chat-search/widget-search-chat').then(
        (m) => m.searchChatSettings,
      ),
    'search/guided-search/finder-teaser': () =>
      import('@marketplace/search/guided-search/widget-finder-teaser').then(
        (m) => m.finderTeaserSettings,
      ),
    'search/number-search/number-field': () =>
      import('@marketplace/search/number-search/widget-number-field').then(
        (m) => m.numberFieldSettings,
      ),
    'search/saved-searches/save-this-search': () =>
      import('@marketplace/search/saved-searches/widget-save-this-search').then(
        (m) => m.saveThisSearchSettings,
      ),
    'search/saved-searches/new-matches': () =>
      import('@marketplace/search/saved-searches/widget-new-matches').then(
        (m) => m.newMatchesSettings,
      ),
    'search/wanted/wanted-card': () =>
      import('@marketplace/search/wanted/widget-wanted-card').then(
        (m) => m.wantedCardSettings,
      ),
  },
};
