import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Catalogs that suppliers or buyers upload and keep here.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('procurement/hosted-catalogs'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Hosted catalogs',
        resolve: {
          page: pageLayout('procurement/hosted-catalogs/hosted-catalogs'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/hosted-catalogs/feature-hosted-catalogs'
            )
          ).HostedCatalogsPage,
      },
      {
        path: 'hosted-catalog/:id',
        title: 'Hosted catalog',
        resolve: {
          page: pageLayout('procurement/hosted-catalogs/hosted-catalog'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/hosted-catalogs/feature-hosted-catalog'
            )
          ).HostedCatalogPage,
      },
      {
        path: 'upload-a-catalog',
        title: 'Upload a catalog',
        resolve: {
          page: pageLayout('procurement/hosted-catalogs/upload-a-catalog'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/hosted-catalogs/feature-upload-a-catalog'
            )
          ).UploadACatalogPage,
      },
      {
        path: 'catalog-coverage',
        title: 'Catalog coverage',
        resolve: {
          page: pageLayout('procurement/hosted-catalogs/catalog-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/hosted-catalogs/feature-catalog-coverage'
            )
          ).CatalogCoveragePage,
      },
      {
        path: 'map-catalog-columns',
        title: 'Map catalog columns',
        resolve: {
          page: pageLayout('procurement/hosted-catalogs/map-catalog-columns'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/hosted-catalogs/feature-map-catalog-columns'
            )
          ).MapCatalogColumnsPage,
      },
    ],
  },
];
