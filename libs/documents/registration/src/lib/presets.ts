import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'home/papers-to-sign': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'document',
      title: 'Papers to sign',
      empty: 'Nothing waits for your signature',
      as: 'rows',
      sort: 'updatedAt',
      filters: [{ name: 'status', value: 'review' }],
      whenEmpty: 'say',
    },
  },
  'contracts/contracts-that-end-soon': {
    like: 'records/explorer/record-countdown',
    options: {
      kind: 'document',
      title: 'Next contract to end',
      empty: 'No contract ends soon',
      when: 'endsAt',
      linkLabel: 'Have a look',
      filters: [{ name: 'status', value: 'final' }],
      link: 'documents/contracts/contract',
      whenEmpty: 'say',
    },
  },
  'signing/waiting-for-signature': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'document',
      title: 'Waiting for signature',
      empty: 'Everything is signed',
      as: 'table',
      sort: 'updatedAt',
      filters: [{ name: 'status', value: 'review' }],
      link: 'documents/signing/signing-status',
      whenEmpty: 'say',
    },
  },
};
