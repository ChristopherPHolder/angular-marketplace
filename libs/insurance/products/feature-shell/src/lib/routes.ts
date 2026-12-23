import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the products of a page show.
 * Only for people with `insurance.products.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insurance/products'),
      permissionGuard('insurance.products.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cover products',
        resolve: { page: pageLayout('insurance/products/cover-products') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/products/feature-cover-products'
            )
          ).CoverProductsPage,
      },
      {
        path: 'cover-product/:id',
        title: 'Cover product',
        resolve: { page: pageLayout('insurance/products/cover-product') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/products/feature-cover-product'
            )
          ).CoverProductPage,
      },
      {
        path: 'design-a-cover-product',
        title: 'Design a cover product',
        resolve: {
          page: pageLayout('insurance/products/design-a-cover-product'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/products/feature-design-a-cover-product'
            )
          ).DesignACoverProductPage,
      },
      {
        path: 'product-performance',
        title: 'Product performance',
        resolve: { page: pageLayout('insurance/products/product-performance') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/products/feature-product-performance'
            )
          ).ProductPerformancePage,
      },
      {
        path: 'set-exclusions',
        title: 'Set exclusions',
        resolve: { page: pageLayout('insurance/products/set-exclusions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/products/feature-set-exclusions'
            )
          ).SetExclusionsPage,
      },
    ],
  },
];
