// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'results/result-list': () =>
    import('@marketplace/search/results/widget-result-list').then(
      (m) => m.ResultListWidget,
    ),
  'results/result-map': () =>
    import('@marketplace/search/results/widget-result-map').then(
      (m) => m.ResultMapWidget,
    ),
  'results/result-gallery': () =>
    import('@marketplace/search/results/widget-result-gallery').then(
      (m) => m.ResultGalleryWidget,
    ),
  'results/sort-menu': () =>
    import('@marketplace/search/results/widget-sort-menu').then(
      (m) => m.SortMenuWidget,
    ),
  'results/result-grid': () =>
    import('@marketplace/search/results/widget-result-grid').then(
      (m) => m.ResultGridWidget,
    ),
  'results/result-calendar': () =>
    import('@marketplace/search/results/widget-result-calendar').then(
      (m) => m.ResultCalendarWidget,
    ),
  'results/result-comparison': () =>
    import('@marketplace/search/results/widget-result-comparison').then(
      (m) => m.ResultComparisonWidget,
    ),
  'results/grouped-results': () =>
    import('@marketplace/search/results/widget-grouped-results').then(
      (m) => m.GroupedResultsWidget,
    ),
  'results/no-results': () =>
    import('@marketplace/search/results/widget-no-results').then(
      (m) => m.NoResultsWidget,
    ),
  'results/search-trail': () =>
    import('@marketplace/search/results/widget-search-trail').then(
      (m) => m.SearchTrailWidget,
    ),
  'query/search-bar': () =>
    import('@marketplace/search/query/widget-search-bar').then(
      (m) => m.SearchBarWidget,
    ),
  'query/suggestions': () =>
    import('@marketplace/search/query/widget-suggestions').then(
      (m) => m.SuggestionsWidget,
    ),
  'query/recent-searches': () =>
    import('@marketplace/search/query/widget-recent-searches').then(
      (m) => m.RecentSearchesWidget,
    ),
  'query/spelling-correction': () =>
    import('@marketplace/search/query/widget-spelling-correction').then(
      (m) => m.SpellingCorrectionWidget,
    ),
  'filters/filter-panel': () =>
    import('@marketplace/search/filters/widget-filter-panel').then(
      (m) => m.FilterPanelWidget,
    ),
  'filters/active-filters': () =>
    import('@marketplace/search/filters/widget-active-filters').then(
      (m) => m.ActiveFiltersWidget,
    ),
  'filters/quick-filters': () =>
    import('@marketplace/search/filters/widget-quick-filters').then(
      (m) => m.QuickFiltersWidget,
    ),
  'filters/answer-links': () =>
    import('@marketplace/search/filters/widget-answer-links').then(
      (m) => m.AnswerLinksWidget,
    ),
  'filters/price-histogram': () =>
    import('@marketplace/search/filters/widget-price-histogram').then(
      (m) => m.PriceHistogramWidget,
    ),
  'map-search/draw-an-area': () =>
    import('@marketplace/search/map-search/widget-draw-an-area').then(
      (m) => m.DrawAnAreaWidget,
    ),
  'map-search/nearby-listings': () =>
    import('@marketplace/search/map-search/widget-nearby-listings').then(
      (m) => m.NearbyListingsWidget,
    ),
  'map-search/location-picker': () =>
    import('@marketplace/search/map-search/widget-location-picker').then(
      (m) => m.LocationPickerWidget,
    ),
  'photo-search/photo-search-button': () =>
    import('@marketplace/search/photo-search/widget-photo-search-button').then(
      (m) => m.PhotoSearchButtonWidget,
    ),
  'voice-search/voice-search-button': () =>
    import('@marketplace/search/voice-search/widget-voice-search-button').then(
      (m) => m.VoiceSearchButtonWidget,
    ),
  'chat-search/search-chat': () =>
    import('@marketplace/search/chat-search/widget-search-chat').then(
      (m) => m.SearchChatWidget,
    ),
  'guided-search/finder-teaser': () =>
    import('@marketplace/search/guided-search/widget-finder-teaser').then(
      (m) => m.FinderTeaserWidget,
    ),
  'number-search/number-field': () =>
    import('@marketplace/search/number-search/widget-number-field').then(
      (m) => m.NumberFieldWidget,
    ),
  'saved-searches/save-this-search': () =>
    import('@marketplace/search/saved-searches/widget-save-this-search').then(
      (m) => m.SaveThisSearchWidget,
    ),
  'saved-searches/new-matches': () =>
    import('@marketplace/search/saved-searches/widget-new-matches').then(
      (m) => m.NewMatchesWidget,
    ),
  'wanted/wanted-card': () =>
    import('@marketplace/search/wanted/widget-wanted-card').then(
      (m) => m.WantedCardWidget,
    ),
};
