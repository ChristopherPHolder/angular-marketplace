import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What was reported and still needs a decision.
 * Only for people with `trust-safety.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('trust-safety/home'),
      permissionGuard('trust-safety.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Safety queue',
        resolve: { page: pageLayout('trust-safety/home/safety-queue') },
        loadComponent: async () =>
          (await import('@marketplace/trust-safety/home/feature-safety-queue'))
            .SafetyQueuePage,
      },
      {
        path: 'safety-case/:id',
        title: 'Safety case',
        resolve: { page: pageLayout('trust-safety/home/safety-case') },
        loadComponent: async () =>
          (await import('@marketplace/trust-safety/home/feature-safety-case'))
            .SafetyCasePage,
      },
      {
        path: 'open-a-safety-case',
        title: 'Open a safety case',
        resolve: { page: pageLayout('trust-safety/home/open-a-safety-case') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/home/feature-open-a-safety-case'
            )
          ).OpenASafetyCasePage,
      },
      {
        path: 'safety-overview',
        title: 'Safety overview',
        resolve: { page: pageLayout('trust-safety/home/safety-overview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/home/feature-safety-overview'
            )
          ).SafetyOverviewPage,
      },
      {
        path: 'bulk-decide-reports',
        title: 'Bulk decide reports',
        resolve: { page: pageLayout('trust-safety/home/bulk-decide-reports') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/home/feature-bulk-decide-reports'
            )
          ).BulkDecideReportsPage,
      },
    ],
  },
];
