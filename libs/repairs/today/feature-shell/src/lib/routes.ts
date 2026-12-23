import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The workshop today.
 * Only for people with `repairs.today.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('repairs/today'),
      permissionGuard('repairs.today.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Workshop today',
        resolve: { page: pageLayout('repairs/today/workshop-today') },
        loadComponent: async () =>
          (await import('@marketplace/repairs/today/feature-workshop-today'))
            .WorkshopTodayPage,
      },
    ],
  },
];
