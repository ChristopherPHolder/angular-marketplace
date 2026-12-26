import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'boosts/sponsored-sellers': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'seller',
      title: 'Sponsored sellers',
      empty: 'There are no sponsored sellers right now',
      as: 'grid',
      count: 3,
      sort: '-rating',
      filters: [{ name: 'status', value: 'active' }],
      link: 'listing/sellers',
      whenEmpty: 'say',
    },
  },
  'creatives/ad-preview': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'campaign',
      title: 'How your ad looks',
      empty: 'There is no ad to show yet',
      words: 'audience',
      picture: 'picture',
      linkLabel: 'Change it',
      page: 'advertising/creatives',
      sort: '-startsAt',
      whenEmpty: 'say',
    },
  },
};
