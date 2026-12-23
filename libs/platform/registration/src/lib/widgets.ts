// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'clients/client-status': () =>
    import('@marketplace/platform/clients/widget-client-status').then(
      (m) => m.ClientStatusWidget,
    ),
  'packages/package-usage': () =>
    import('@marketplace/platform/packages/widget-package-usage').then(
      (m) => m.PackageUsageWidget,
    ),
  'source-catalog/source-popularity': () =>
    import(
      '@marketplace/platform/source-catalog/widget-source-popularity'
    ).then((m) => m.SourcePopularityWidget),
  'releases/release-notice': () =>
    import('@marketplace/platform/releases/widget-release-notice').then(
      (m) => m.ReleaseNoticeWidget,
    ),
  'billing/open-bills': () =>
    import('@marketplace/platform/billing/widget-open-bills').then(
      (m) => m.OpenBillsWidget,
    ),
  'incidents/incident-notice': () =>
    import('@marketplace/platform/incidents/widget-incident-notice').then(
      (m) => m.IncidentNoticeWidget,
    ),
};
