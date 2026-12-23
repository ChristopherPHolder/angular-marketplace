import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Taking things in.
 * Only for people with `repairs.intake.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('repairs/intake'),
      permissionGuard('repairs.intake.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Items taken in',
        resolve: { page: pageLayout('repairs/intake/items-taken-in') },
        loadComponent: async () =>
          (await import('@marketplace/repairs/intake/feature-items-taken-in'))
            .ItemsTakenInPage,
      },
      {
        path: 'take-in-an-item',
        title: 'Take in an item',
        resolve: { page: pageLayout('repairs/intake/take-in-an-item') },
        loadComponent: async () =>
          (await import('@marketplace/repairs/intake/feature-take-in-an-item'))
            .TakeInAnItemPage,
      },
    ],
  },
];
