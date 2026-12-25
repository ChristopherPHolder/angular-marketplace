import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'items/recently-changed-items': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'item',
      title: 'Changed recently',
      empty: 'Nothing was changed yet',
      as: 'rows',
      sort: '-updatedAt',
      link: 'product-data/items/item',
      whenEmpty: 'say',
    },
  },
  'missing-details/missing-details': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'item',
      title: 'Missing details',
      empty: 'There are no items yet',
      as: 'rows',
      sort: 'completeness',
      where: [{ name: 'missing', is: 'there' }],
      whenEmpty: 'say',
    },
  },
  'translations/translation-progress': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'item',
      title: 'Ready for translation',
      empty: 'There are no items yet',
      by: 'status',
      partLabel: 'State',
      valueLabel: 'Items',
      shares: true,
      names: [
        { value: 'approved', label: 'Ready to translate' },
        { value: 'review', label: 'Waiting for approval' },
        { value: 'draft', label: 'Still being written' },
      ],
      count: 20,
      whenEmpty: 'say',
    },
  },
  'pictures/items-without-pictures': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'item',
      title: 'Items without pictures',
      empty: 'There are no items yet',
      as: 'grid',
      sort: '-updatedAt',
      where: [{ name: 'pictures', is: 'missing' }],
      whenEmpty: 'say',
    },
  },
  'approvals/items-to-approve': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'item',
      title: 'Items to approve',
      empty: 'Nothing waits for you',
      as: 'rows',
      sort: '-updatedAt',
      filters: [{ name: 'status', value: 'review' }],
      link: 'product-data/approvals/approve-an-item',
      whenEmpty: 'say',
    },
  },
  'outlets/outlet-errors': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'source-connection',
      title: 'Outlets with errors',
      empty: 'Every outlet works',
      as: 'rows',
      sort: 'name',
      filters: [{ name: 'status', value: 'failing' }],
      whenEmpty: 'say',
    },
  },
};
