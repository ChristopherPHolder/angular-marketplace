import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Catalogs each account is allowed to see.
 * Only for people with `contract-pricing.catalogs.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('contract-pricing/catalogs'),
      permissionGuard('contract-pricing.catalogs.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Assigned catalogs',
        resolve: {
          page: pageLayout('contract-pricing/catalogs/assigned-catalogs'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/catalogs/feature-assigned-catalogs'
            )
          ).AssignedCatalogsPage,
      },
      {
        path: 'assigned-catalog/:id',
        title: 'Assigned catalog',
        resolve: {
          page: pageLayout('contract-pricing/catalogs/assigned-catalog'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/catalogs/feature-assigned-catalog'
            )
          ).AssignedCatalogPage,
      },
      {
        path: 'build-an-assigned-catalog',
        title: 'Build an assigned catalog',
        resolve: {
          page: pageLayout(
            'contract-pricing/catalogs/build-an-assigned-catalog',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/catalogs/feature-build-an-assigned-catalog'
            )
          ).BuildAnAssignedCatalogPage,
      },
      {
        path: 'catalog-visibility',
        title: 'Catalog visibility',
        resolve: {
          page: pageLayout('contract-pricing/catalogs/catalog-visibility'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/catalogs/feature-catalog-visibility'
            )
          ).CatalogVisibilityPage,
      },
      {
        path: 'assign-a-catalog-to-accounts',
        title: 'Assign a catalog to accounts',
        resolve: {
          page: pageLayout(
            'contract-pricing/catalogs/assign-a-catalog-to-accounts',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/catalogs/feature-assign-a-catalog-to-accounts'
            )
          ).AssignACatalogToAccountsPage,
      },
    ],
  },
];
