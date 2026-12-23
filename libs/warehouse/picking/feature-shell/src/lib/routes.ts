import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Fetching what was ordered.
 * Only for people with `warehouse.picking.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('warehouse/picking'),
      permissionGuard('warehouse.picking.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Pick lists',
        resolve: { page: pageLayout('warehouse/picking/pick-lists') },
        loadComponent: async () =>
          (await import('@marketplace/warehouse/picking/feature-pick-lists'))
            .PickListsPage,
      },
      {
        path: 'pick-a-list',
        title: 'Pick a list',
        resolve: { page: pageLayout('warehouse/picking/pick-a-list') },
        loadComponent: async () =>
          (await import('@marketplace/warehouse/picking/feature-pick-a-list'))
            .PickAListPage,
      },
    ],
  },
];
