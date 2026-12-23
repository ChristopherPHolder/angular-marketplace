import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Comparing names with lists of people we may not serve.
 * Only for people with `compliance.name-checks.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('compliance/name-checks'),
      permissionGuard('compliance.name-checks.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Name checks',
        resolve: { page: pageLayout('compliance/name-checks/name-checks') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/name-checks/feature-name-checks'
            )
          ).NameChecksPage,
      },
      {
        path: 'name-check/:id',
        title: 'Name check',
        resolve: { page: pageLayout('compliance/name-checks/name-check') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/name-checks/feature-name-check'
            )
          ).NameCheckPage,
      },
    ],
  },
];
