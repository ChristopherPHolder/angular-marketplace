import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'saved-searches/new-matches': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'listing',
      title: 'New since your last visit',
      empty: 'Nothing new has come in',
      as: 'rows',
      sort: '-publishedAt',
      filters: [{ name: 'status', value: 'live' }],
      link: 'listing/details',
      all: 'search/saved-searches',
      allLabel: 'All saved searches',
      whenEmpty: 'say',
    },
  },
};
