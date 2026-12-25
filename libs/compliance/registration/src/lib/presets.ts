import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'today/open-duties': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'task',
      title: 'Open duties',
      empty: 'Nothing is due at the moment',
      as: 'table',
      sort: 'dueAt',
      filters: [{ name: 'status', value: 'open' }],
      whenEmpty: 'say',
    },
  },
  'recalls/recall-notice': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'recall',
      title: 'Running recalls',
      empty: 'Nothing is being recalled',
      as: 'rows',
      sort: '-startedAt',
      filters: [{ name: 'status', value: 'open' }],
      link: 'compliance/recalls/recall',
      whenEmpty: 'hide',
    },
  },
  'privacy-requests/privacy-requests-due': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'case',
      title: 'Privacy requests due',
      empty: 'No request waits for an answer',
      as: 'table',
      sort: 'answerBy',
      filters: [{ name: 'status', value: 'open' }],
      link: 'compliance/privacy-requests/privacy-request',
      whenEmpty: 'say',
    },
  },
  'retention/records-to-delete': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'document',
      title: 'Records to delete',
      empty: 'Nothing has to be deleted',
      as: 'table',
      sort: 'keepUntil',
      filters: [{ name: 'status', value: 'expired' }],
      whenEmpty: 'say',
    },
  },
  'product-safety/missing-certificates': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'item',
      title: 'Missing certificates',
      empty: 'Every item has what it needs',
      as: 'table',
      sort: 'updatedAt',
      where: [{ name: 'missing', is: 'there' }],
      whenEmpty: 'say',
    },
  },
  'name-checks/hits-to-check': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'case',
      title: 'Hits to check',
      empty: 'No hit waits to be checked',
      as: 'table',
      sort: 'openedAt',
      filters: [{ name: 'status', value: 'new' }],
      link: 'compliance/name-checks/name-check',
      whenEmpty: 'say',
    },
  },
  'policies/policies-to-confirm': {
    like: 'records/explorer/record-progress',
    options: {
      kind: 'document',
      title: 'Policies in force',
      empty: 'There are no policies yet',
      done: 'final',
      reached: 'in force',
      open: 'still being written',
      filters: [{ name: 'kind', value: 'policy' }],
      whenEmpty: 'say',
    },
  },
  'audits/next-audit': {
    like: 'records/explorer/record-countdown',
    options: {
      kind: 'task',
      title: 'Next audit',
      empty: 'No audit is planned',
      when: 'dueAt',
      linkLabel: 'See what to prepare',
      filters: [
        { name: 'status', value: 'open' },
        { name: 'kind', value: 'check' },
      ],
      link: 'compliance/audits/audit',
      whenEmpty: 'say',
    },
  },
};
