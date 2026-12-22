import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How many visitors buy.
 * Only for people with `insights.conversion.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/conversion'),
      permissionGuard('insights.conversion.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sales funnel',
        resolve: { page: pageLayout('insights/conversion/sales-funnel') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insights/conversion/feature-sales-funnel'
            )
          ).SalesFunnelPage,
      },
      {
        path: 'drop-off',
        title: 'Drop-off',
        resolve: { page: pageLayout('insights/conversion/drop-off') },
        loadComponent: async () =>
          (await import('@marketplace/insights/conversion/feature-drop-off'))
            .DropOffPage,
      },
    ],
  },
];
