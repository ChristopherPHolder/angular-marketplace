// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/failing-now': () =>
    import('@marketplace/integrations/home/widget-failing-now').then(
      (m) => m.FailingNowWidget,
    ),
  'home/sync-volume': () =>
    import('@marketplace/integrations/home/widget-sync-volume').then(
      (m) => m.SyncVolumeWidget,
    ),
  'home/expiring-credentials': () =>
    import('@marketplace/integrations/home/widget-expiring-credentials').then(
      (m) => m.ExpiringCredentialsWidget,
    ),
  'connector-catalog/new-connectors': () =>
    import(
      '@marketplace/integrations/connector-catalog/widget-new-connectors'
    ).then((m) => m.NewConnectorsWidget),
  'connector-catalog/most-used': () =>
    import('@marketplace/integrations/connector-catalog/widget-most-used').then(
      (m) => m.MostUsedWidget,
    ),
  'connector-catalog/deprecated': () =>
    import(
      '@marketplace/integrations/connector-catalog/widget-deprecated'
    ).then((m) => m.DeprecatedWidget),
  'sync-jobs/running-now': () =>
    import('@marketplace/integrations/sync-jobs/widget-running-now').then(
      (m) => m.RunningNowWidget,
    ),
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
  'field-mappings/broken-mappings': () =>
    import(
      '@marketplace/integrations/field-mappings/widget-broken-mappings'
    ).then((m) => m.BrokenMappingsWidget),
  'field-mappings/last-change': () =>
    import('@marketplace/integrations/field-mappings/widget-last-change').then(
      (m) => m.LastChangeWidget,
    ),
  'error-queue/queue-depth': () =>
    import('@marketplace/integrations/error-queue/widget-queue-depth').then(
      (m) => m.QueueDepthWidget,
    ),
  'error-queue/oldest-error': () =>
    import('@marketplace/integrations/error-queue/widget-oldest-error').then(
      (m) => m.OldestErrorWidget,
    ),
  'error-queue/error-spike': () =>
    import('@marketplace/integrations/error-queue/widget-error-spike').then(
      (m) => m.ErrorSpikeWidget,
    ),
  'erp/unposted-orders': () =>
    import('@marketplace/integrations/erp/widget-unposted-orders').then(
      (m) => m.UnpostedOrdersWidget,
    ),
  'erp/last-posting': () =>
    import('@marketplace/integrations/erp/widget-last-posting').then(
      (m) => m.LastPostingWidget,
    ),
  'erp/mismatched-totals': () =>
    import('@marketplace/integrations/erp/widget-mismatched-totals').then(
      (m) => m.MismatchedTotalsWidget,
    ),
  'edi/unacknowledged': () =>
    import('@marketplace/integrations/edi/widget-unacknowledged').then(
      (m) => m.UnacknowledgedWidget,
    ),
  'edi/rejected-messages': () =>
    import('@marketplace/integrations/edi/widget-rejected-messages').then(
      (m) => m.RejectedMessagesWidget,
    ),
  'edi/partner-status': () =>
    import('@marketplace/integrations/edi/widget-partner-status').then(
      (m) => m.PartnerStatusWidget,
    ),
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
  'events-stream/lagging-consumers': () =>
    import(
      '@marketplace/integrations/events-stream/widget-lagging-consumers'
    ).then((m) => m.LaggingConsumersWidget),
  'events-stream/events-per-minute': () =>
    import(
      '@marketplace/integrations/events-stream/widget-events-per-minute'
    ).then((m) => m.EventsPerMinuteWidget),
  'events-stream/dead-letters': () =>
    import('@marketplace/integrations/events-stream/widget-dead-letters').then(
      (m) => m.DeadLettersWidget,
    ),
  'api-usage/top-consumer': () =>
    import('@marketplace/integrations/api-usage/widget-top-consumer').then(
      (m) => m.TopConsumerWidget,
    ),
  'api-usage/near-quota': () =>
    import('@marketplace/integrations/api-usage/widget-near-quota').then(
      (m) => m.NearQuotaWidget,
    ),
  'api-usage/error-share': () =>
    import('@marketplace/integrations/api-usage/widget-error-share').then(
      (m) => m.ErrorShareWidget,
    ),
  'environments/drift-found': () =>
    import('@marketplace/integrations/environments/widget-drift-found').then(
      (m) => m.DriftFoundWidget,
    ),
  'environments/pending-promotion': () =>
    import(
      '@marketplace/integrations/environments/widget-pending-promotion'
    ).then((m) => m.PendingPromotionWidget),
  'environments/last-release': () =>
    import('@marketplace/integrations/environments/widget-last-release').then(
      (m) => m.LastReleaseWidget,
    ),
  'monitoring/open-alerts': () =>
    import('@marketplace/integrations/monitoring/widget-open-alerts').then(
      (m) => m.OpenAlertsWidget,
    ),
  'monitoring/uptime-today': () =>
    import('@marketplace/integrations/monitoring/widget-uptime-today').then(
      (m) => m.UptimeTodayWidget,
    ),
  'monitoring/on-call': () =>
    import('@marketplace/integrations/monitoring/widget-on-call').then(
      (m) => m.OnCallWidget,
    ),
};
