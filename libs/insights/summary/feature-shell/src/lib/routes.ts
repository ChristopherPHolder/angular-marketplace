import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How a seller is doing, in one page.
 * Only for people with `insights.summary.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/summary'),
      permissionGuard('insights.summary.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'How your shop is doing',
        resolve: { page: pageLayout('insights/summary/insights-home') },
        loadComponent: async () =>
          (await import('@marketplace/insights/summary/feature-insights-home'))
            .InsightsHomePage,
      },
    ],
  },
];
