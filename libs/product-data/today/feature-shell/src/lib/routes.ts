import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What product data needs today.
 * Only for people with `product-data.today.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('product-data/today'),
      permissionGuard('product-data.today.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Product data today',
        resolve: { page: pageLayout('product-data/today/product-data-today') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/today/feature-product-data-today'
            )
          ).ProductDataTodayPage,
      },
    ],
  },
];
