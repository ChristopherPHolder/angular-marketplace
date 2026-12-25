import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'feeds/activity-feed': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'review',
      title: 'What is happening',
      empty: 'It is quiet so far',
      as: 'grid',
      sort: '-createdAt',
      whenEmpty: 'hide',
    },
  },
  'feeds/live-stream': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'listing',
      title: 'Just in',
      empty: 'Nothing new right now',
      as: 'grid',
      count: 8,
      sort: '-publishedAt',
      filters: [{ name: 'status', value: 'live' }],
      link: 'listing/details',
      whenEmpty: 'hide',
    },
  },
  'shopfronts/about-the-shop': {
    like: 'blocks/text/topics',
    options: {
      title: 'About the shop',
      topics: [
        {
          title: 'How it began',
          text: 'Two friends and a garage full of chairs.',
        },
        {
          title: 'What we stand for',
          text: 'Repair first, replace only when we must.',
        },
        {
          title: 'Where to find us',
          text: 'By the harbour, open on weekdays.',
        },
      ],
    },
  },
  'shopfronts/shop-policies': {
    like: 'blocks/text/topics',
    options: {
      title: 'Shop policies',
      topics: [
        { title: 'Returns', text: 'Within fourteen days, for any reason.' },
        { title: 'Delivery', text: 'Within three working days.' },
        { title: 'Payment', text: 'By card, transfer or on pickup.' },
      ],
    },
  },
  'shopfronts/shop-hours': {
    like: 'blocks/text/text-table',
    options: {
      title: 'Opening hours',
      columns: ['Days', 'Hours'],
      rows: [
        'Monday to Friday | 09:00 to 18:00',
        'Saturday | 10:00 to 14:00',
        'Sunday | Closed',
      ],
    },
  },
};
