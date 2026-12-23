import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What suppliers charge.
 * Only for people with `purchasing.supplier-bills.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('purchasing/supplier-bills'),
      permissionGuard('purchasing.supplier-bills.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Supplier bills',
        resolve: {
          page: pageLayout('purchasing/supplier-bills/supplier-bills'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/supplier-bills/feature-supplier-bills'
            )
          ).SupplierBillsPage,
      },
      {
        path: 'check-a-supplier-bill',
        title: 'Check a supplier bill',
        resolve: {
          page: pageLayout('purchasing/supplier-bills/check-a-supplier-bill'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/supplier-bills/feature-check-a-supplier-bill'
            )
          ).CheckASupplierBillPage,
      },
    ],
  },
];
