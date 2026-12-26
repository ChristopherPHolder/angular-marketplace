import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'investors/share-price': {
    like: 'blocks/numbers/chart-block',
    options: {
      title: 'Share price',
      measure: 'Price',
      rows: [
        { label: 'Jan', value: 24 },
        { label: 'Feb', value: 27 },
        { label: 'Mar', value: 26 },
        { label: 'Apr', value: 31 },
      ],
      as: 'line',
    },
  },
  'customers-stories/story-of-the-week': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'article',
      title: 'Story of the week',
      empty: 'No story yet',
      words: 'summary',
      linkLabel: 'Read the story',
      page: 'company-site/customers-stories',
      sort: '-publishedAt',
      filters: [{ name: 'status', value: 'published' }],
      whenEmpty: 'hide',
    },
  },
  'trust/service-status-now': {
    like: 'blocks/text/checklist',
    options: {
      title: 'Service status',
      things: [
        { name: 'Website', there: true },
        { name: 'Payments', there: true },
        { name: 'Search', there: true },
        { name: 'Messages', there: false },
      ],
      there: 'Working',
      missing: 'Disrupted',
    },
  },
};
