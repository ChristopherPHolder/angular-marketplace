import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * The catalog of each sale, for everyone.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('saleroom/catalogs')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sale catalogs',
        resolve: { page: pageLayout('saleroom/catalogs/sale-catalogs') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/catalogs/feature-sale-catalogs'))
            .SaleCatalogsPage,
      },
      {
        path: 'sale-catalog/:id',
        title: 'Sale catalog',
        resolve: { page: pageLayout('saleroom/catalogs/sale-catalog') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/catalogs/feature-sale-catalog'))
            .SaleCatalogPage,
      },
    ],
  },
];
