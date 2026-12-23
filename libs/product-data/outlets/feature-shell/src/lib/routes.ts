import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Where product data goes.
 * Only for people with `product-data.outlets.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('product-data/outlets'),
      permissionGuard('product-data.outlets.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Where items appear',
        resolve: {
          page: pageLayout('product-data/outlets/where-items-appear'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/outlets/feature-where-items-appear'
            )
          ).WhereItemsAppearPage,
      },
      {
        path: 'outlet-rules',
        title: 'Outlet rules',
        resolve: { page: pageLayout('product-data/outlets/outlet-rules') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product-data/outlets/feature-outlet-rules'
            )
          ).OutletRulesPage,
      },
    ],
  },
];
