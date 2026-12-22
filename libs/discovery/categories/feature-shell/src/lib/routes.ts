import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * The way a market sorts what it has.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('discovery/categories')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'All categories',
        resolve: { page: pageLayout('discovery/categories/category-index') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/discovery/categories/feature-category-index'
            )
          ).CategoryIndexPage,
      },
      {
        path: 'category/:id',
        title: 'Category',
        resolve: { page: pageLayout('discovery/categories/category') },
        loadComponent: async () =>
          (await import('@marketplace/discovery/categories/feature-category'))
            .CategoryPage,
      },
    ],
  },
];
