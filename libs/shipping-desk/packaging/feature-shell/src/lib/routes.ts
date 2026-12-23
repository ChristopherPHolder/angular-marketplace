import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the packaging of a page show.
 * Only for people with `shipping-desk.packaging.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('shipping-desk/packaging'),
      permissionGuard('shipping-desk.packaging.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Package types',
        resolve: { page: pageLayout('shipping-desk/packaging/package-types') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/packaging/feature-package-types'
            )
          ).PackageTypesPage,
      },
      {
        path: 'package-type/:id',
        title: 'Package type',
        resolve: { page: pageLayout('shipping-desk/packaging/package-type') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/packaging/feature-package-type'
            )
          ).PackageTypePage,
      },
      {
        path: 'add-a-package-type',
        title: 'Add a package type',
        resolve: {
          page: pageLayout('shipping-desk/packaging/add-a-package-type'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/packaging/feature-add-a-package-type'
            )
          ).AddAPackageTypePage,
      },
      {
        path: 'packing-efficiency',
        title: 'Packing efficiency',
        resolve: {
          page: pageLayout('shipping-desk/packaging/packing-efficiency'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/packaging/feature-packing-efficiency'
            )
          ).PackingEfficiencyPage,
      },
      {
        path: 'assign-packaging-rules',
        title: 'Assign packaging rules',
        resolve: {
          page: pageLayout('shipping-desk/packaging/assign-packaging-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/packaging/feature-assign-packaging-rules'
            )
          ).AssignPackagingRulesPage,
      },
    ],
  },
];
