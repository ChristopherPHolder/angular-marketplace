import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'visibility/visibility-tips': {
    like: 'blocks/text/topics',
    options: {
      title: 'Be seen more often',
      topics: [
        {
          title: 'Show it from every side',
          text: 'Listings with six pictures or more are opened twice as often.',
        },
        {
          title: 'Say what it is first',
          text: 'People read the first five words of a title. Colours and praise can wait.',
        },
        {
          title: 'Fill in the details',
          text: 'Whoever filters by size only finds you when you say the size.',
        },
        {
          title: 'Answer quickly',
          text: 'Sellers who answer within a few hours stand higher up.',
        },
        {
          title: 'Keep prices close to others',
          text: 'A look at the price guide takes a minute.',
        },
      ],
    },
  },
  'alerts/latest-insight-alerts': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'notification',
      title: 'Something changed',
      empty: 'Nothing unusual. We tell you when something is',
      as: 'grid',
      sort: '-sentAt',
      all: 'insights/alerts/insight-alerts',
      allLabel: 'All alerts',
      whenEmpty: 'say',
    },
  },
};
