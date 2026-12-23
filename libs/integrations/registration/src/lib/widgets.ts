// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/failing-now': preset('records/explorer/record-list', {
    kind: 'source-connection',
    title: 'Failing now',
    empty: 'Every connection works',
    as: 'table',
    sort: '-lastRunAt',
    filters: [{ name: 'status', value: 'failing' }],
    link: 'integrations/home/connection-detail',
    whenEmpty: 'say',
  }),
  'home/sync-volume': preset('records/explorer/record-breakdown', {
    kind: 'sync-run',
    title: 'Sync volume',
    empty: 'Nothing was synchronised',
    by: 'connectionName',
    sum: 'read',
    partLabel: 'Connection',
    valueLabel: 'Records',
    whenEmpty: 'say',
  }),
  'home/expiring-credentials': () =>
    import('@marketplace/integrations/home/widget-expiring-credentials').then(
      (m) => m.ExpiringCredentialsWidget,
    ),
  'connector-catalog/new-connectors': preset('records/explorer/record-list', {
    kind: 'app',
    title: 'New connectors',
    empty: 'No new connector',
    as: 'grid',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'live' }],
    link: 'integrations/connector-catalog/connector-profile',
    whenEmpty: 'say',
  }),
  'connector-catalog/most-used': preset('records/explorer/record-list', {
    kind: 'app',
    title: 'Most used',
    empty: 'No connector is used yet',
    as: 'carousel',
    sort: '-installs',
    filters: [],
    link: 'integrations/connector-catalog/connector-profile',
    whenEmpty: 'say',
  }),
  'connector-catalog/deprecated': preset('records/explorer/record-list', {
    kind: 'app',
    title: 'Being retired',
    empty: 'Nothing is being retired',
    as: 'table',
    filters: [{ name: 'status', value: 'paused' }],
    link: 'integrations/connector-catalog/connector-profile',
    whenEmpty: 'say',
  }),
  'sync-jobs/running-now': preset('records/explorer/record-list', {
    kind: 'sync-run',
    title: 'Running now',
    empty: 'Nothing is running',
    as: 'rows',
    sort: '-startedAt',
    filters: [{ name: 'status', value: 'running' }],
    link: 'integrations/sync-jobs/sync-run',
    whenEmpty: 'say',
  }),
  'sync-jobs/next-run': () =>
    import('@marketplace/integrations/sync-jobs/widget-next-run').then(
      (m) => m.NextRunWidget,
    ),
  'sync-jobs/slowest-job': () =>
    import('@marketplace/integrations/sync-jobs/widget-slowest-job').then(
      (m) => m.SlowestJobWidget,
    ),
  'field-mappings/unmapped-fields': () =>
    import(
      '@marketplace/integrations/field-mappings/widget-unmapped-fields'
    ).then((m) => m.UnmappedFieldsWidget),
  'field-mappings/broken-mappings': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Broken mappings',
    empty: 'Every mapping works',
    as: 'table',
    filters: [{ name: 'status', value: 'off' }],
    link: 'integrations/field-mappings/field-mapping',
    whenEmpty: 'say',
  }),
  'field-mappings/last-change': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Changed lately',
    empty: 'No mapping yet',
    as: 'grid',
    sort: '-validFrom',
    filters: [],
    link: 'integrations/field-mappings/field-mapping',
    whenEmpty: 'say',
  }),
  'error-queue/queue-depth': preset('records/explorer/record-breakdown', {
    kind: 'case',
    title: 'Queue depth',
    empty: 'The queue is empty',
    by: 'priority',
    partLabel: 'Priority',
    valueLabel: 'Errors',
    whenEmpty: 'say',
  }),
  'error-queue/oldest-error': () =>
    import('@marketplace/integrations/error-queue/widget-oldest-error').then(
      (m) => m.OldestErrorWidget,
    ),
  'error-queue/error-spike': () =>
    import('@marketplace/integrations/error-queue/widget-error-spike').then(
      (m) => m.ErrorSpikeWidget,
    ),
  'erp/unposted-orders': preset('records/explorer/record-list', {
    kind: 'order',
    title: 'Unposted orders',
    empty: 'Every order is posted',
    as: 'table',
    sort: 'placedAt',
    filters: [{ name: 'status', value: 'paid' }],
    whenEmpty: 'say',
  }),
  'erp/last-posting': preset('records/explorer/record-list', {
    kind: 'order',
    title: 'Posted lately',
    empty: 'Nothing was posted',
    as: 'table',
    sort: '-placedAt',
    filters: [],
    whenEmpty: 'say',
  }),
  'erp/mismatched-totals': () =>
    import('@marketplace/integrations/erp/widget-mismatched-totals').then(
      (m) => m.MismatchedTotalsWidget,
    ),
  'edi/unacknowledged': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Unacknowledged',
    empty: 'Everything is confirmed',
    as: 'table',
    sort: 'updatedAt',
    filters: [{ name: 'status', value: 'review' }],
    link: 'integrations/edi/electronic-document',
    whenEmpty: 'say',
  }),
  'edi/rejected-messages': () =>
    import('@marketplace/integrations/edi/widget-rejected-messages').then(
      (m) => m.RejectedMessagesWidget,
    ),
  'edi/partner-status': preset('records/explorer/record-list', {
    kind: 'company',
    title: 'Partners',
    empty: 'No partner is connected',
    as: 'grid',
    filters: [{ name: 'status', value: 'active' }],
    whenEmpty: 'say',
  }),
  'files/missing-file': () =>
    import('@marketplace/integrations/files/widget-missing-file').then(
      (m) => m.MissingFileWidget,
    ),
  'files/late-arrivals': () =>
    import('@marketplace/integrations/files/widget-late-arrivals').then(
      (m) => m.LateArrivalsWidget,
    ),
  'files/file-size-alert': () =>
    import('@marketplace/integrations/files/widget-file-size-alert').then(
      (m) => m.FileSizeAlertWidget,
    ),
  'events-stream/lagging-consumers': preset('records/explorer/record-list', {
    kind: 'webhook',
    title: 'Lagging consumers',
    empty: 'Every receiver keeps up',
    as: 'table',
    filters: [{ name: 'status', value: 'paused' }],
    link: 'integrations/events-stream/event-type',
    whenEmpty: 'say',
  }),
  'events-stream/events-per-minute': () =>
    import(
      '@marketplace/integrations/events-stream/widget-events-per-minute'
    ).then((m) => m.EventsPerMinuteWidget),
  'events-stream/dead-letters': preset('records/explorer/record-list', {
    kind: 'webhook',
    title: 'Dead letters',
    empty: 'Nothing was lost',
    as: 'rows',
    sort: '-failuresInARow',
    filters: [{ name: 'status', value: 'failing' }],
    link: 'integrations/events-stream/event-type',
    whenEmpty: 'say',
  }),
  'api-usage/top-consumer': () =>
    import('@marketplace/integrations/api-usage/widget-top-consumer').then(
      (m) => m.TopConsumerWidget,
    ),
  'api-usage/near-quota': () =>
    import('@marketplace/integrations/api-usage/widget-near-quota').then(
      (m) => m.NearQuotaWidget,
    ),
  'api-usage/error-share': preset('records/explorer/record-breakdown', {
    kind: 'api-request',
    title: 'Answers by status',
    empty: 'No calls yet',
    by: 'statusCode',
    partLabel: 'Answer',
    valueLabel: 'Calls',
    whenEmpty: 'say',
  }),
  'environments/drift-found': () =>
    import('@marketplace/integrations/environments/widget-drift-found').then(
      (m) => m.DriftFoundWidget,
    ),
  'environments/pending-promotion': preset('records/explorer/record-list', {
    kind: 'release',
    title: 'Waiting to go live',
    empty: 'Nothing waits to go live',
    as: 'table',
    sort: 'plannedAt',
    filters: [{ name: 'status', value: 'planned' }],
    link: 'integrations/environments/integration-environment',
    whenEmpty: 'say',
  }),
  'environments/last-release': preset('records/explorer/record-list', {
    kind: 'release',
    title: 'Last releases',
    empty: 'Nothing was released',
    as: 'table',
    sort: '-plannedAt',
    filters: [{ name: 'status', value: 'live' }],
    link: 'integrations/environments/integration-environment',
    whenEmpty: 'say',
  }),
  'monitoring/open-alerts': preset('records/explorer/record-list', {
    kind: 'incident',
    title: 'Open alerts',
    empty: 'All quiet',
    as: 'rows',
    sort: '-startedAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'integrations/monitoring/integration-alert',
    whenEmpty: 'say',
  }),
  'monitoring/uptime-today': () =>
    import('@marketplace/integrations/monitoring/widget-uptime-today').then(
      (m) => m.UptimeTodayWidget,
    ),
  'monitoring/on-call': () =>
    import('@marketplace/integrations/monitoring/widget-on-call').then(
      (m) => m.OnCallWidget,
    ),
};
