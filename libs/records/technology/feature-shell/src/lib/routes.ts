import { Routes } from '@angular/router';
import { recordRoutes } from '@marketplace/records/parts/feature-record';

/**
 * Technology: the records of the market.
 * Only for people with `records.technology.view`.
 */
export const routes: Routes = recordRoutes({
  domain: 'technology',
  entries: [
    {
      kind: 'market',
      path: 'markets',
      page: 'market-record',
      label: 'Market',
      labelMany: 'Markets',
    },
    {
      kind: 'metric',
      path: 'metrics',
      page: 'metric-record',
      label: 'Number',
      labelMany: 'Numbers',
    },
    {
      kind: 'source-connection',
      path: 'source-connections',
      page: 'source-connection-record',
      label: 'Connected source',
      labelMany: 'Connected sources',
    },
    {
      kind: 'app',
      path: 'apps',
      page: 'app-record',
      label: 'App',
      labelMany: 'Apps',
    },
    {
      kind: 'installed-app',
      path: 'installed-apps',
      page: 'installed-app-record',
      label: 'Installed app',
      labelMany: 'Installed apps',
    },
    {
      kind: 'api-key',
      path: 'api-keys',
      page: 'api-key-record',
      label: 'API key',
      labelMany: 'API keys',
    },
    {
      kind: 'webhook',
      path: 'webhooks',
      page: 'webhook-record',
      label: 'Webhook',
      labelMany: 'Webhooks',
    },
    {
      kind: 'webhook-delivery',
      path: 'webhook-deliveries',
      page: 'webhook-delivery-record',
      label: 'Message',
      labelMany: 'Messages',
    },
    {
      kind: 'api-request',
      path: 'api-requests',
      page: 'api-request-record',
      label: 'Request',
      labelMany: 'Requests',
    },
    {
      kind: 'workflow',
      path: 'workflows',
      page: 'workflow-record',
      label: 'Workflow',
      labelMany: 'Workflows',
    },
    {
      kind: 'workflow-run',
      path: 'workflow-runs',
      page: 'workflow-run-record',
      label: 'Run',
      labelMany: 'Runs',
    },
    {
      kind: 'sync-run',
      path: 'sync-runs',
      page: 'sync-run-record',
      label: 'Sync run',
      labelMany: 'Sync runs',
    },
    {
      kind: 'release',
      path: 'releases',
      page: 'release-record',
      label: 'Release',
      labelMany: 'Releases',
    },
  ],
});
