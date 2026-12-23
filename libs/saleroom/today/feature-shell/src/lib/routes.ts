import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The saleroom today.
 * Only for people with `saleroom.today.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('saleroom/today'),
      permissionGuard('saleroom.today.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Saleroom today',
        resolve: { page: pageLayout('saleroom/today/saleroom-today') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/today/feature-saleroom-today'))
            .SaleroomTodayPage,
      },
    ],
  },
];
