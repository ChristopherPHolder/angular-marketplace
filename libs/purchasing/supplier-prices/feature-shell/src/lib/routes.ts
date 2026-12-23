import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What suppliers ask.
 * Only for people with `purchasing.supplier-prices.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('purchasing/supplier-prices'),
      permissionGuard('purchasing.supplier-prices.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Supplier prices',
        resolve: {
          page: pageLayout('purchasing/supplier-prices/supplier-prices'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/supplier-prices/feature-supplier-prices'
            )
          ).SupplierPricesPage,
      },
      {
        path: 'compare-suppliers',
        title: 'Compare suppliers',
        resolve: {
          page: pageLayout('purchasing/supplier-prices/compare-suppliers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/supplier-prices/feature-compare-suppliers'
            )
          ).CompareSuppliersPage,
      },
    ],
  },
];
