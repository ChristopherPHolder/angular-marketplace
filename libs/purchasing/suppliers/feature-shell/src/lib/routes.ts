import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who you buy from.
 * Only for people with `purchasing.suppliers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('purchasing/suppliers'),
      permissionGuard('purchasing.suppliers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Suppliers',
        resolve: { page: pageLayout('purchasing/suppliers/suppliers') },
        loadComponent: async () =>
          (await import('@marketplace/purchasing/suppliers/feature-suppliers'))
            .SuppliersPage,
      },
      {
        path: 'supplier/:id',
        title: 'Supplier',
        resolve: { page: pageLayout('purchasing/suppliers/supplier') },
        loadComponent: async () =>
          (await import('@marketplace/purchasing/suppliers/feature-supplier'))
            .SupplierPage,
      },
      {
        path: 'add-a-supplier',
        title: 'Add a supplier',
        resolve: { page: pageLayout('purchasing/suppliers/add-a-supplier') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/suppliers/feature-add-a-supplier'
            )
          ).AddASupplierPage,
      },
    ],
  },
];
