import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Your stores.
 * Only for people with `stores.directory.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('stores/directory'),
      permissionGuard('stores.directory.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Stores',
        resolve: { page: pageLayout('stores/directory/stores') },
        loadComponent: async () =>
          (await import('@marketplace/stores/directory/feature-stores'))
            .StoresPage,
      },
      {
        path: 'store/:id',
        title: 'Store',
        resolve: { page: pageLayout('stores/directory/store') },
        loadComponent: async () =>
          (await import('@marketplace/stores/directory/feature-store'))
            .StorePage,
      },
      {
        path: 'edit-a-store/:id',
        title: 'Edit a store',
        resolve: { page: pageLayout('stores/directory/edit-a-store') },
        loadComponent: async () =>
          (await import('@marketplace/stores/directory/feature-edit-a-store'))
            .EditAStorePage,
      },
    ],
  },
];
