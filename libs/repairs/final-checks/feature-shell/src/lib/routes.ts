import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The last look before it goes back.
 * Only for people with `repairs.final-checks.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('repairs/final-checks'),
      permissionGuard('repairs.final-checks.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Items to check',
        resolve: { page: pageLayout('repairs/final-checks/items-to-check') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/repairs/final-checks/feature-items-to-check'
            )
          ).ItemsToCheckPage,
      },
      {
        path: 'final-check',
        title: 'Final check',
        resolve: { page: pageLayout('repairs/final-checks/final-check') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/repairs/final-checks/feature-final-check'
            )
          ).FinalCheckPage,
      },
    ],
  },
];
