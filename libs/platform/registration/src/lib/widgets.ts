// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'clients/client-status': preset('records/explorer/record-list', {
    kind: 'client',
    title: 'Clients',
    empty: 'No client yet',
    as: 'grid',
    filters: [],
    link: 'platform/clients/client',
    whenEmpty: 'say',
  }),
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
  'billing/open-bills': preset('records/explorer/record-list', {
    kind: 'invoice',
    title: 'Open bills',
    empty: 'Every bill is paid',
    as: 'grid',
    sort: '-issuedAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'platform/billing/client-bill',
    whenEmpty: 'say',
  }),
  'incidents/incident-notice': () =>
    import('@marketplace/platform/incidents/widget-incident-notice').then(
      (m) => m.IncidentNoticeWidget,
    ),
};
