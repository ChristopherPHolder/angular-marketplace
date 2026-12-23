import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Bringing new goods in with no history to lean on.
 * Only for people with `planning.new-products.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('planning/new-products'),
      permissionGuard('planning.new-products.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Product introductions',
        resolve: {
          page: pageLayout('planning/new-products/product-introductions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/new-products/feature-product-introductions'
            )
          ).ProductIntroductionsPage,
      },
      {
        path: 'product-introduction/:id',
        title: 'Product introduction',
        resolve: {
          page: pageLayout('planning/new-products/product-introduction'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/new-products/feature-product-introduction'
            )
          ).ProductIntroductionPage,
      },
      {
        path: 'forecast-a-new-product',
        title: 'Forecast a new product',
        resolve: {
          page: pageLayout('planning/new-products/forecast-a-new-product'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/new-products/feature-forecast-a-new-product'
            )
          ).ForecastANewProductPage,
      },
      {
        path: 'launch-accuracy',
        title: 'Launch accuracy',
        resolve: { page: pageLayout('planning/new-products/launch-accuracy') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/new-products/feature-launch-accuracy'
            )
          ).LaunchAccuracyPage,
      },
      {
        path: 'pick-a-comparable-item',
        title: 'Pick a comparable item',
        resolve: {
          page: pageLayout('planning/new-products/pick-a-comparable-item'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/new-products/feature-pick-a-comparable-item'
            )
          ).PickAComparableItemPage,
      },
    ],
  },
];
