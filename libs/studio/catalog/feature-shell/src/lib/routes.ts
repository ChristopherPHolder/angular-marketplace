import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What can be sold, what is asked about it, and how people find it.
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
        path: 'listing-page',
        title: 'What a page adds for a kind',
        resolve: { page: pageLayout('studio/catalog/listing-page') },
        loadComponent: async () =>
          (await import('@marketplace/studio/catalog/feature-listing-page'))
            .ListingPagePage,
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
      {
        path: 'things',
        title: 'What people own',
        resolve: { page: pageLayout('studio/catalog/things') },
        loadComponent: async () =>
          (await import('@marketplace/studio/catalog/feature-things'))
            .ThingsPage,
      },
      {
        path: 'thing',
        title: 'Something people own',
        resolve: { page: pageLayout('studio/catalog/thing') },
        loadComponent: async () =>
          (await import('@marketplace/studio/catalog/feature-thing')).ThingPage,
      },
    ],
  },
];
