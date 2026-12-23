import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Technology: the records of the market.
 * Only for people with `records.technology.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('records.technology.view')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'markets' },
      {
        path: 'markets',
        title: 'Markets',
        resolve: { page: pageLayout('records/technology/markets') },
        loadComponent: async () =>
          (await import('@marketplace/records/technology/feature-markets'))
            .MarketsPage,
      },
      {
        path: 'markets/:id',
        title: 'Market',
        resolve: { page: pageLayout('records/technology/market-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-market-record'
            )
          ).MarketRecordPage,
      },
      {
        path: 'metrics',
        title: 'Numbers',
        resolve: { page: pageLayout('records/technology/metrics') },
        loadComponent: async () =>
          (await import('@marketplace/records/technology/feature-metrics'))
            .MetricsPage,
      },
      {
        path: 'metrics/:id',
        title: 'Number',
        resolve: { page: pageLayout('records/technology/metric-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-metric-record'
            )
          ).MetricRecordPage,
      },
      {
        path: 'source-connections',
        title: 'Connected sources',
        resolve: { page: pageLayout('records/technology/source-connections') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-source-connections'
            )
          ).SourceConnectionsPage,
      },
      {
        path: 'source-connections/:id',
        title: 'Connected source',
        resolve: {
          page: pageLayout('records/technology/source-connection-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-source-connection-record'
            )
          ).SourceConnectionRecordPage,
      },
      {
        path: 'apps',
        title: 'Apps',
        resolve: { page: pageLayout('records/technology/apps') },
        loadComponent: async () =>
          (await import('@marketplace/records/technology/feature-apps'))
            .AppsPage,
      },
      {
        path: 'apps/:id',
        title: 'App',
        resolve: { page: pageLayout('records/technology/app-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/technology/feature-app-record'))
            .AppRecordPage,
      },
      {
        path: 'installed-apps',
        title: 'Installed apps',
        resolve: { page: pageLayout('records/technology/installed-apps') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-installed-apps'
            )
          ).InstalledAppsPage,
      },
      {
        path: 'installed-apps/:id',
        title: 'Installed app',
        resolve: {
          page: pageLayout('records/technology/installed-app-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-installed-app-record'
            )
          ).InstalledAppRecordPage,
      },
      {
        path: 'api-keys',
        title: 'API keys',
        resolve: { page: pageLayout('records/technology/api-keys') },
        loadComponent: async () =>
          (await import('@marketplace/records/technology/feature-api-keys'))
            .ApiKeysPage,
      },
      {
        path: 'api-keys/:id',
        title: 'API key',
        resolve: { page: pageLayout('records/technology/api-key-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-api-key-record'
            )
          ).ApiKeyRecordPage,
      },
      {
        path: 'webhooks',
        title: 'Webhooks',
        resolve: { page: pageLayout('records/technology/webhooks') },
        loadComponent: async () =>
          (await import('@marketplace/records/technology/feature-webhooks'))
            .WebhooksPage,
      },
      {
        path: 'webhooks/:id',
        title: 'Webhook',
        resolve: { page: pageLayout('records/technology/webhook-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-webhook-record'
            )
          ).WebhookRecordPage,
      },
      {
        path: 'webhook-deliveries',
        title: 'Messages',
        resolve: { page: pageLayout('records/technology/webhook-deliveries') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-webhook-deliveries'
            )
          ).WebhookDeliveriesPage,
      },
      {
        path: 'webhook-deliveries/:id',
        title: 'Message',
        resolve: {
          page: pageLayout('records/technology/webhook-delivery-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-webhook-delivery-record'
            )
          ).WebhookDeliveryRecordPage,
      },
      {
        path: 'api-requests',
        title: 'Requests',
        resolve: { page: pageLayout('records/technology/api-requests') },
        loadComponent: async () =>
          (await import('@marketplace/records/technology/feature-api-requests'))
            .ApiRequestsPage,
      },
      {
        path: 'api-requests/:id',
        title: 'Request',
        resolve: { page: pageLayout('records/technology/api-request-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-api-request-record'
            )
          ).ApiRequestRecordPage,
      },
      {
        path: 'workflows',
        title: 'Workflows',
        resolve: { page: pageLayout('records/technology/workflows') },
        loadComponent: async () =>
          (await import('@marketplace/records/technology/feature-workflows'))
            .WorkflowsPage,
      },
      {
        path: 'workflows/:id',
        title: 'Workflow',
        resolve: { page: pageLayout('records/technology/workflow-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-workflow-record'
            )
          ).WorkflowRecordPage,
      },
      {
        path: 'workflow-runs',
        title: 'Runs',
        resolve: { page: pageLayout('records/technology/workflow-runs') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-workflow-runs'
            )
          ).WorkflowRunsPage,
      },
      {
        path: 'workflow-runs/:id',
        title: 'Run',
        resolve: { page: pageLayout('records/technology/workflow-run-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-workflow-run-record'
            )
          ).WorkflowRunRecordPage,
      },
      {
        path: 'sync-runs',
        title: 'Sync runs',
        resolve: { page: pageLayout('records/technology/sync-runs') },
        loadComponent: async () =>
          (await import('@marketplace/records/technology/feature-sync-runs'))
            .SyncRunsPage,
      },
      {
        path: 'sync-runs/:id',
        title: 'Sync run',
        resolve: { page: pageLayout('records/technology/sync-run-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-sync-run-record'
            )
          ).SyncRunRecordPage,
      },
      {
        path: 'releases',
        title: 'Releases',
        resolve: { page: pageLayout('records/technology/releases') },
        loadComponent: async () =>
          (await import('@marketplace/records/technology/feature-releases'))
            .ReleasesPage,
      },
      {
        path: 'releases/:id',
        title: 'Release',
        resolve: { page: pageLayout('records/technology/release-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/technology/feature-release-record'
            )
          ).ReleaseRecordPage,
      },
    ],
  },
];
