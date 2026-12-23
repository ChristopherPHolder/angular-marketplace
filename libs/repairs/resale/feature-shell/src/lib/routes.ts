import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Selling what was repaired or taken back.
 * Only for people with `repairs.resale.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('repairs/resale'),
      permissionGuard('repairs.resale.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ready to sell',
        resolve: { page: pageLayout('repairs/resale/ready-to-sell') },
        loadComponent: async () =>
          (await import('@marketplace/repairs/resale/feature-ready-to-sell'))
            .ReadyToSellPage,
      },
      {
        path: 'put-it-up-for-sale',
        title: 'Put it up for sale',
        resolve: { page: pageLayout('repairs/resale/put-it-up-for-sale') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/repairs/resale/feature-put-it-up-for-sale'
            )
          ).PutItUpForSalePage,
      },
    ],
  },
];
