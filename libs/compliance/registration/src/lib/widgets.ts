// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'today/open-duties': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Open duties',
    empty: 'Nothing is due at the moment',
    as: 'table',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    whenEmpty: 'say',
  }),
  'recalls/recall-notice': preset('records/explorer/record-list', {
    kind: 'recall',
    title: 'Running recalls',
    empty: 'Nothing is being recalled',
    as: 'rows',
    sort: '-startedAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'compliance/recalls/recall',
    whenEmpty: 'hide',
  }),
  'privacy-requests/privacy-requests-due': preset(
    'records/explorer/record-list',
    {
      kind: 'case',
      title: 'Privacy requests due',
      empty: 'No request waits for an answer',
      as: 'table',
      sort: 'answerBy',
      filters: [{ name: 'status', value: 'open' }],
      link: 'compliance/privacy-requests/privacy-request',
      whenEmpty: 'say',
    },
  ),
  'retention/records-to-delete': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Records to delete',
    empty: 'Nothing has to be deleted',
    as: 'table',
    sort: 'keepUntil',
    filters: [{ name: 'status', value: 'expired' }],
    whenEmpty: 'say',
  }),
  'product-safety/missing-certificates': () =>
    import(
      '@marketplace/compliance/product-safety/widget-missing-certificates'
    ).then((m) => m.MissingCertificatesWidget),
  'name-checks/hits-to-check': preset('records/explorer/record-list', {
    kind: 'case',
    title: 'Hits to check',
    empty: 'No hit waits to be checked',
    as: 'table',
    sort: 'openedAt',
    filters: [{ name: 'status', value: 'new' }],
    link: 'compliance/name-checks/name-check',
    whenEmpty: 'say',
  }),
  'policies/policies-to-confirm': () =>
    import('@marketplace/compliance/policies/widget-policies-to-confirm').then(
      (m) => m.PoliciesToConfirmWidget,
    ),
  'audits/next-audit': () =>
    import('@marketplace/compliance/audits/widget-next-audit').then(
      (m) => m.NextAuditWidget,
    ),
};
