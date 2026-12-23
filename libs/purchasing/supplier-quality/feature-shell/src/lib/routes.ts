import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How good suppliers are.
 * Only for people with `purchasing.supplier-quality.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('purchasing/supplier-quality'),
      permissionGuard('purchasing.supplier-quality.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Supplier quality',
        resolve: {
          page: pageLayout('purchasing/supplier-quality/supplier-quality'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/supplier-quality/feature-supplier-quality'
            )
          ).SupplierQualityPage,
      },
    ],
  },
];
