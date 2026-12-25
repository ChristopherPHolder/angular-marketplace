import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'clients/client-status': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'client',
      title: 'Clients',
      empty: 'No client yet',
      as: 'grid',
      link: 'platform/clients/client',
      whenEmpty: 'say',
    },
  },
  'packages/package-usage': {
    like: 'blocks/numbers/chart-block',
    options: {
      title: 'Packages in use',
      measure: 'Clients',
      rows: [
        { label: 'Starter', value: 34 },
        { label: 'Growth', value: 51 },
        { label: 'Enterprise', value: 12 },
      ],
      as: 'ranking',
      what: 'Package',
    },
  },
  'source-catalog/source-popularity': {
    like: 'blocks/numbers/chart-block',
    options: {
      title: 'Popular sources',
      measure: 'Markets',
      rows: [
        { label: 'Shop system', value: 48 },
        { label: 'Ticket system', value: 23 },
        { label: 'Warehouse system', value: 17 },
      ],
      as: 'ranking',
      what: 'Source',
    },
  },
  'releases/release-notice': {
    like: 'blocks/notices/notice',
    options: {
      title: 'New release',
      text: 'A new version of the platform is out. See what changed.',
      link: 'Read what changed',
      path: 'platform/releases',
    },
  },
  'billing/open-bills': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'invoice',
      title: 'Open bills',
      empty: 'Every bill is paid',
      as: 'grid',
      sort: '-issuedAt',
      filters: [{ name: 'status', value: 'open' }],
      link: 'platform/billing/client-bill',
      whenEmpty: 'say',
    },
  },
  'incidents/incident-notice': {
    like: 'blocks/notices/notice',
    options: {
      title: 'Something is wrong',
      text: 'We are looking into a problem that affects some markets.',
      link: 'Follow it',
      path: 'platform/incidents',
    },
  },
};
