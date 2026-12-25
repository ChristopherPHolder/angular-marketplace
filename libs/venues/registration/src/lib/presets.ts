import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'home/tickets-sold': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'venue-event',
      title: 'Selling now',
      empty: 'Nothing is on sale',
      as: 'grid',
      filters: [{ name: 'status', value: 'on-sale' }],
      whenEmpty: 'say',
    },
  },
  'programs/program-today': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'venue-event',
      title: 'Coming up',
      empty: 'Nothing is planned',
      as: 'grid',
      sort: 'startsAt',
      whenEmpty: 'say',
    },
  },
};
