import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Sending listings to price comparison sites.
 * Only for people with `marketing.price-comparison.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/price-comparison'),
      permissionGuard('marketing.price-comparison.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Product feeds',
        resolve: {
          page: pageLayout('marketing/price-comparison/product-feeds'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/price-comparison/feature-product-feeds'
            )
          ).ProductFeedsPage,
      },
      {
        path: 'feed-editor',
        title: 'Feed editor',
        resolve: { page: pageLayout('marketing/price-comparison/feed-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/price-comparison/feature-feed-editor'
            )
          ).FeedEditorPage,
      },
      {
        path: 'feed-errors',
        title: 'Feed errors',
        resolve: { page: pageLayout('marketing/price-comparison/feed-errors') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/price-comparison/feature-feed-errors'
            )
          ).FeedErrorsPage,
      },
    ],
  },
];
