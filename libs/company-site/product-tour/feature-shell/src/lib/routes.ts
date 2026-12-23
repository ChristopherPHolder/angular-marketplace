import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Showing what the market can do.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/product-tour')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Product tour',
        resolve: { page: pageLayout('company-site/product-tour/product-tour') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/product-tour/feature-product-tour'
            )
          ).ProductTourPage,
      },
      {
        path: 'features',
        title: 'Features',
        resolve: { page: pageLayout('company-site/product-tour/features') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/product-tour/feature-features'
            )
          ).FeaturesPage,
      },
      {
        path: 'feature/:id',
        title: 'Feature',
        resolve: { page: pageLayout('company-site/product-tour/feature') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/product-tour/feature-feature'
            )
          ).FeaturePage,
      },
    ],
  },
];
