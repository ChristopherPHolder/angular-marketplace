import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What can’t be repaired.
 * Only for people with `repairs.recycling.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('repairs/recycling'),
      permissionGuard('repairs.recycling.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Items to recycle',
        resolve: { page: pageLayout('repairs/recycling/items-to-recycle') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/repairs/recycling/feature-items-to-recycle'
            )
          ).ItemsToRecyclePage,
      },
      {
        path: 'hand-over-for-recycling',
        title: 'Hand over for recycling',
        resolve: {
          page: pageLayout('repairs/recycling/hand-over-for-recycling'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/repairs/recycling/feature-hand-over-for-recycling'
            )
          ).HandOverForRecyclingPage,
      },
    ],
  },
];
