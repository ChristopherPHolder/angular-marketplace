import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What buyers have to do today.
 * Only for people with `purchasing.today.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('purchasing/today'),
      permissionGuard('purchasing.today.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Purchasing today',
        resolve: { page: pageLayout('purchasing/today/purchasing-today') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/today/feature-purchasing-today'
            )
          ).PurchasingTodayPage,
      },
    ],
  },
];
