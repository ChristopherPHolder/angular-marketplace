import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the category curation of a page show.
 * Only for people with `merchandising.category-curation.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('merchandising/category-curation'),
      permissionGuard('merchandising.category-curation.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Curated categories',
        resolve: {
          page: pageLayout(
            'merchandising/category-curation/curated-categories',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/category-curation/feature-curated-categories'
            )
          ).CuratedCategoriesPage,
      },
      {
        path: 'curated-category/:id',
        title: 'Curated category',
        resolve: {
          page: pageLayout('merchandising/category-curation/curated-category'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/category-curation/feature-curated-category'
            )
          ).CuratedCategoryPage,
      },
      {
        path: 'pin-listings',
        title: 'Pin listings',
        resolve: {
          page: pageLayout('merchandising/category-curation/pin-listings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/category-curation/feature-pin-listings'
            )
          ).PinListingsPage,
      },
      {
        path: 'category-performance',
        title: 'Category performance',
        resolve: {
          page: pageLayout(
            'merchandising/category-curation/category-performance',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/category-curation/feature-category-performance'
            )
          ).CategoryPerformancePage,
      },
      {
        path: 'bury-listings',
        title: 'Bury listings',
        resolve: {
          page: pageLayout('merchandising/category-curation/bury-listings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/category-curation/feature-bury-listings'
            )
          ).BuryListingsPage,
      },
    ],
  },
];
