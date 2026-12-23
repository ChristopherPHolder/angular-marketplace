import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What the warehouse has to do today.
 * Only for people with `warehouse.today.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('warehouse/today'),
      permissionGuard('warehouse.today.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Warehouse today',
        resolve: { page: pageLayout('warehouse/today/warehouse-today') },
        loadComponent: async () =>
          (await import('@marketplace/warehouse/today/feature-warehouse-today'))
            .WarehouseTodayPage,
      },
    ],
  },
];
