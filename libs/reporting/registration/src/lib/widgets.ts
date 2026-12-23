// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/favourite-reports': preset('records/explorer/record-list', {
    kind: 'report',
    title: 'Favourite reports',
    empty: 'No report yet',
    as: 'grid',
    sort: '-lastRunAt',
    filters: [{ name: 'status', value: 'published' }],
    link: 'reporting/home/report-view',
    whenEmpty: 'say',
  }),
  'home/shared-with-me': preset('records/explorer/record-list', {
    kind: 'report',
    title: 'Shared with me',
    empty: 'Nothing was shared',
    as: 'table',
    sort: 'title',
    filters: [{ name: 'status', value: 'published' }],
    link: 'reporting/home/report-view',
    whenEmpty: 'say',
  }),
  'home/broken-reports': () =>
    import('@marketplace/reporting/home/widget-broken-reports').then(
      (m) => m.BrokenReportsWidget,
    ),
  'builder/preview-rows': () =>
    import('@marketplace/reporting/builder/widget-preview-rows').then(
      (m) => m.PreviewRowsWidget,
    ),
  'builder/query-cost': () =>
    import('@marketplace/reporting/builder/widget-query-cost').then(
      (m) => m.QueryCostWidget,
    ),
  'builder/field-suggestions': preset('records/explorer/record-list', {
    kind: 'metric',
    title: 'Suggested fields',
    empty: 'No suggestion',
    as: 'grid',
    filters: [],
    whenEmpty: 'say',
  }),
  'dashboards-studio/my-dashboard': preset('records/explorer/record-list', {
    kind: 'report',
    title: 'On my dashboard',
    empty: 'Your dashboard is empty',
    as: 'carousel',
    sort: '-lastRunAt',
    filters: [],
    link: 'reporting/dashboards-studio/custom-dashboard',
    whenEmpty: 'say',
  }),
  'dashboards-studio/stale-tiles': preset('records/explorer/record-list', {
    kind: 'report',
    title: 'Stale tiles',
    empty: 'Every tile is fresh',
    as: 'rows',
    sort: 'lastRunAt',
    filters: [{ name: 'status', value: 'published' }],
    link: 'reporting/dashboards-studio/custom-dashboard',
    whenEmpty: 'say',
  }),
  'dashboards-studio/most-viewed': () =>
    import('@marketplace/reporting/dashboards-studio/widget-most-viewed').then(
      (m) => m.MostViewedWidget,
    ),
  'schedules/next-delivery': () =>
    import('@marketplace/reporting/schedules/widget-next-delivery').then(
      (m) => m.NextDeliveryWidget,
    ),
  'schedules/failed-deliveries': preset('records/explorer/record-list', {
    kind: 'notification',
    title: 'Failed deliveries',
    empty: 'Every delivery arrived',
    as: 'table',
    sort: '-sentAt',
    filters: [{ name: 'status', value: 'unread' }],
    whenEmpty: 'say',
  }),
  'schedules/recipient-count': preset('records/explorer/record-breakdown', {
    kind: 'notification',
    title: 'Recipients by channel',
    empty: 'Nothing was sent',
    by: 'channel',
    partLabel: 'Channel',
    valueLabel: 'Recipients',
    whenEmpty: 'say',
  }),
  'data-exports/ready-downloads': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Ready downloads',
    empty: 'No export is ready',
    as: 'table',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'final' }],
    link: 'reporting/data-exports/export-job',
    whenEmpty: 'say',
  }),
  'data-exports/running-exports': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Running exports',
    empty: 'Nothing is running',
    as: 'rows',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'reporting/data-exports/export-job',
    whenEmpty: 'say',
  }),
  'data-exports/large-exports': () =>
    import('@marketplace/reporting/data-exports/widget-large-exports').then(
      (m) => m.LargeExportsWidget,
    ),
  'data-sources/out-of-date': preset('records/explorer/record-list', {
    kind: 'source-connection',
    title: 'Out of date',
    empty: 'Every source is current',
    as: 'table',
    sort: 'lastRunAt',
    filters: [{ name: 'status', value: 'connected' }],
    link: 'reporting/data-sources/report-dataset',
    whenEmpty: 'say',
  }),
  'data-sources/row-counts': preset('records/explorer/record-breakdown', {
    kind: 'source-connection',
    title: 'Rows by source',
    empty: 'No source is connected',
    by: 'name',
    sum: 'items',
    partLabel: 'Source',
    valueLabel: 'Rows',
    whenEmpty: 'say',
  }),
  'data-sources/sensitive-columns': () =>
    import('@marketplace/reporting/data-sources/widget-sensitive-columns').then(
      (m) => m.SensitiveColumnsWidget,
    ),
  'metric-definitions/disputed-figures': () =>
    import(
      '@marketplace/reporting/metric-definitions/widget-disputed-figures'
    ).then((m) => m.DisputedFiguresWidget),
  'metric-definitions/owners-missing': () =>
    import(
      '@marketplace/reporting/metric-definitions/widget-owners-missing'
    ).then((m) => m.OwnersMissingWidget),
  'metric-definitions/new-figures': preset('records/explorer/record-list', {
    kind: 'metric',
    title: 'New figures',
    empty: 'No new figure',
    as: 'table',
    sort: 'label',
    filters: [],
    link: 'reporting/metric-definitions/defined-figure',
    whenEmpty: 'say',
  }),
  'targets/off-track': preset('records/explorer/record-list', {
    kind: 'goal',
    title: 'Off track',
    empty: 'Every target is on track',
    as: 'table',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'at-risk' }],
    link: 'reporting/targets/target',
    whenEmpty: 'say',
  }),
  'targets/nearly-there': () =>
    import('@marketplace/reporting/targets/widget-nearly-there').then(
      (m) => m.NearlyThereWidget,
    ),
  'targets/owner-list': preset('records/explorer/record-breakdown', {
    kind: 'goal',
    title: 'Targets by owner',
    empty: 'No target has an owner',
    by: 'ownerName',
    partLabel: 'Owner',
    valueLabel: 'Targets',
    whenEmpty: 'say',
  }),
  'alerts-on-data/fired-today': preset('records/explorer/record-list', {
    kind: 'notification',
    title: 'Fired today',
    empty: 'No alert fired',
    as: 'rows',
    sort: '-sentAt',
    filters: [{ name: 'status', value: 'unread' }],
    whenEmpty: 'say',
  }),
  'alerts-on-data/noisy-alerts': () =>
    import('@marketplace/reporting/alerts-on-data/widget-noisy-alerts').then(
      (m) => m.NoisyAlertsWidget,
    ),
  'alerts-on-data/muted': preset('records/explorer/record-list', {
    kind: 'notification',
    title: 'Muted',
    empty: 'Nothing is muted',
    as: 'table',
    filters: [{ name: 'status', value: 'archived' }],
    whenEmpty: 'say',
  }),
  'commentary/unanswered': preset('records/explorer/record-list', {
    kind: 'conversation',
    title: 'Unanswered',
    empty: 'Every question has a reply',
    as: 'rows',
    filters: [{ name: 'status', value: 'open' }],
    whenEmpty: 'say',
  }),
  'commentary/latest-notes': preset('records/explorer/record-list', {
    kind: 'conversation',
    title: 'Latest notes',
    empty: 'No notes yet',
    as: 'table',
    sort: '-lastMessageAt',
    filters: [],
    whenEmpty: 'say',
  }),
  'commentary/mentions-of-me': () =>
    import('@marketplace/reporting/commentary/widget-mentions-of-me').then(
      (m) => m.MentionsOfMeWidget,
    ),
  'statements-pack/missing-sections': () =>
    import(
      '@marketplace/reporting/statements-pack/widget-missing-sections'
    ).then((m) => m.MissingSectionsWidget),
  'statements-pack/due-date': () =>
    import('@marketplace/reporting/statements-pack/widget-due-date').then(
      (m) => m.DueDateWidget,
    ),
  'statements-pack/reviewers': () =>
    import('@marketplace/reporting/statements-pack/widget-reviewers').then(
      (m) => m.ReviewersWidget,
    ),
  'access-to-data/who-can-see': preset('records/explorer/record-list', {
    kind: 'role',
    title: 'Who can see',
    empty: 'No role has access',
    as: 'table',
    sort: 'name',
    filters: [],
    link: 'reporting/access-to-data/report-permission',
    whenEmpty: 'say',
  }),
  'access-to-data/external-shares': () =>
    import('@marketplace/reporting/access-to-data/widget-external-shares').then(
      (m) => m.ExternalSharesWidget,
    ),
  'access-to-data/access-changes': preset('records/explorer/record-list', {
    kind: 'role',
    title: 'Access changes',
    empty: 'Nothing is changing',
    as: 'rows',
    sort: 'name',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'reporting/access-to-data/report-permission',
    whenEmpty: 'say',
  }),
};
