import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What a seller has.
 * Only for people with `selling.inventory.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/inventory'),
      permissionGuard('selling.inventory.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My listings',
        resolve: { page: pageLayout('selling/inventory/my-listings') },
        loadComponent: async () =>
          (await import('@marketplace/selling/inventory/feature-my-listings'))
            .MyListingsPage,
      },
      {
        path: 'bulk-edit',
        title: 'Bulk edit',
        resolve: { page: pageLayout('selling/inventory/bulk-edit') },
        loadComponent: async () =>
          (await import('@marketplace/selling/inventory/feature-bulk-edit'))
            .BulkEditPage,
      },
      {
        path: 'archived-listings',
        title: 'Archived listings',
        resolve: { page: pageLayout('selling/inventory/archived-listings') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/inventory/feature-archived-listings'
            )
          ).ArchivedListingsPage,
      },
    ],
  },
];
