import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'inbox/latest-notifications': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'notification',
      title: 'Latest news for you',
      empty: 'There is nothing new',
      as: 'grid',
      count: 4,
      sort: '-sentAt',
      whenEmpty: 'say',
    },
  },
  'help/suggested-articles': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'guide',
      title: 'Read by many',
      empty: 'There are no articles yet',
      as: 'grid',
      count: 3,
      sort: '-views',
      filters: [{ name: 'status', value: 'published' }],
      link: 'communication/help/help-topic',
      whenEmpty: 'hide',
    },
  },
};
