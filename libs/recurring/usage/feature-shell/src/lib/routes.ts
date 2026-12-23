import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Measuring what is used and charging for it.
 * Only for people with `recurring.usage.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('recurring/usage'),
      permissionGuard('recurring.usage.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Usage meters',
        resolve: { page: pageLayout('recurring/usage/usage-meters') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/usage/feature-usage-meters'))
            .UsageMetersPage,
      },
      {
        path: 'usage-meter/:id',
        title: 'Usage meter',
        resolve: { page: pageLayout('recurring/usage/usage-meter') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/usage/feature-usage-meter'))
            .UsageMeterPage,
      },
      {
        path: 'define-a-meter',
        title: 'Define a meter',
        resolve: { page: pageLayout('recurring/usage/define-a-meter') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/usage/feature-define-a-meter'))
            .DefineAMeterPage,
      },
      {
        path: 'usage-trends',
        title: 'Usage trends',
        resolve: { page: pageLayout('recurring/usage/usage-trends') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/usage/feature-usage-trends'))
            .UsageTrendsPage,
      },
      {
        path: 'correct-usage-records',
        title: 'Correct usage records',
        resolve: { page: pageLayout('recurring/usage/correct-usage-records') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/usage/feature-correct-usage-records'
            )
          ).CorrectUsageRecordsPage,
      },
    ],
  },
];
