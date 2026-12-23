import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Runs that carry data back and forth.
 * Only for people with `integrations.sync-jobs.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('integrations/sync-jobs'),
      permissionGuard('integrations.sync-jobs.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sync runs',
        resolve: { page: pageLayout('integrations/sync-jobs/sync-runs') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/sync-jobs/feature-sync-runs'
            )
          ).SyncRunsPage,
      },
      {
        path: 'sync-run/:id',
        title: 'Sync run',
        resolve: { page: pageLayout('integrations/sync-jobs/sync-run') },
        loadComponent: async () =>
          (await import('@marketplace/integrations/sync-jobs/feature-sync-run'))
            .SyncRunPage,
      },
      {
        path: 'schedule-a-sync',
        title: 'Schedule a sync',
        resolve: { page: pageLayout('integrations/sync-jobs/schedule-a-sync') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/sync-jobs/feature-schedule-a-sync'
            )
          ).ScheduleASyncPage,
      },
      {
        path: 'throughput',
        title: 'Throughput',
        resolve: { page: pageLayout('integrations/sync-jobs/throughput') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/sync-jobs/feature-throughput'
            )
          ).ThroughputPage,
      },
      {
        path: 'replay-a-run',
        title: 'Replay a run',
        resolve: { page: pageLayout('integrations/sync-jobs/replay-a-run') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/sync-jobs/feature-replay-a-run'
            )
          ).ReplayARunPage,
      },
    ],
  },
];
