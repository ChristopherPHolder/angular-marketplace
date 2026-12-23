import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the commodity codes of a page show.
 * Only for people with `cross-border.commodity-codes.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('cross-border/commodity-codes'),
      permissionGuard('cross-border.commodity-codes.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Classified products',
        resolve: {
          page: pageLayout('cross-border/commodity-codes/classified-products'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/commodity-codes/feature-classified-products'
            )
          ).ClassifiedProductsPage,
      },
      {
        path: 'classification-record/:id',
        title: 'Classification record',
        resolve: {
          page: pageLayout(
            'cross-border/commodity-codes/classification-record',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/commodity-codes/feature-classification-record'
            )
          ).ClassificationRecordPage,
      },
      {
        path: 'classify-a-product',
        title: 'Classify a product',
        resolve: {
          page: pageLayout('cross-border/commodity-codes/classify-a-product'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/commodity-codes/feature-classify-a-product'
            )
          ).ClassifyAProductPage,
      },
      {
        path: 'classification-coverage',
        title: 'Classification coverage',
        resolve: {
          page: pageLayout(
            'cross-border/commodity-codes/classification-coverage',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/commodity-codes/feature-classification-coverage'
            )
          ).ClassificationCoveragePage,
      },
      {
        path: 'review-a-suggestion',
        title: 'Review a suggestion',
        resolve: {
          page: pageLayout('cross-border/commodity-codes/review-a-suggestion'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/commodity-codes/feature-review-a-suggestion'
            )
          ).ReviewASuggestionPage,
      },
    ],
  },
];
