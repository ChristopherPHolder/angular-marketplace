import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What a market sells, and how buyers find it.
 * Only for people with `studio.catalog.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.catalog.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Kinds of listings',
        resolve: { page: pageLayout('studio/catalog/listing-types') },
        loadComponent: async () =>
          (await import('@marketplace/studio/catalog/feature-listing-types'))
            .ListingTypesPage,
      },
      {
        path: 'listing-type',
        title: 'Kind of listing',
        resolve: { page: pageLayout('studio/catalog/listing-type') },
        loadComponent: async () =>
          (await import('@marketplace/studio/catalog/feature-listing-type'))
            .ListingTypePage,
      },
      {
        path: 'attributes',
        title: 'Questions of all kinds',
        resolve: { page: pageLayout('studio/catalog/attributes') },
        loadComponent: async () =>
          (await import('@marketplace/studio/catalog/feature-attributes'))
            .AttributesPage,
      },
      {
        path: 'categories',
        title: 'Categories',
        resolve: { page: pageLayout('studio/catalog/categories') },
        loadComponent: async () =>
          (await import('@marketplace/studio/catalog/feature-categories'))
            .CategoriesPage,
      },
    ],
  },
];
