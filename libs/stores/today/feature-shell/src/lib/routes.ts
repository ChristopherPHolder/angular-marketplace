import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The day in one store.
 * Only for people with `stores.today.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('stores/today'),
      permissionGuard('stores.today.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Store today',
        resolve: { page: pageLayout('stores/today/store-today') },
        loadComponent: async () =>
          (await import('@marketplace/stores/today/feature-store-today'))
            .StoreTodayPage,
      },
    ],
  },
];
