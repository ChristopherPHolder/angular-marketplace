import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Which stores do well.
 * Only for people with `stores.comparison.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('stores/comparison'),
      permissionGuard('stores.comparison.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Stores compared',
        resolve: { page: pageLayout('stores/comparison/stores-compared') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/stores/comparison/feature-stores-compared'
            )
          ).StoresComparedPage,
      },
    ],
  },
];
