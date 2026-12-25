import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'support-desk/open-cases': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'case',
      title: 'Open cases',
      empty: 'No case is open',
      as: 'grid',
      sort: '-updatedAt',
      filters: [{ name: 'status', value: 'open' }],
      link: 'operations/support-desk/case',
      whenEmpty: 'say',
    },
  },
  'people/person-summary': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'user',
      title: 'New people',
      empty: 'Nobody new',
      as: 'grid',
      sort: '-joinedAt',
      link: 'operations/people/person',
      whenEmpty: 'say',
    },
  },
  'support-access/support-access-banner': {
    like: 'blocks/notices/notice',
    options: {
      title: 'Support is looking',
      text: 'Somebody from support can see your account while they help you.',
      link: 'What support can see',
      path: 'operations/support-access',
    },
  },
  'system/health-light': {
    like: 'blocks/text/checklist',
    options: {
      title: 'System health',
      things: [
        { name: 'Search', there: true },
        { name: 'Checkout', there: true },
        { name: 'Messages', there: true },
        { name: 'Imports', there: false },
      ],
      there: 'Working',
      missing: 'Down',
    },
  },
};
