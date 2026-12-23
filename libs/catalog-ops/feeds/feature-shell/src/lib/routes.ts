import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Automatic product data from suppliers.
 * Only for people with `catalog-ops.feeds.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('catalog-ops/feeds'),
      permissionGuard('catalog-ops.feeds.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Product feeds',
        resolve: { page: pageLayout('catalog-ops/feeds/product-feeds') },
        loadComponent: async () =>
          (await import('@marketplace/catalog-ops/feeds/feature-product-feeds'))
            .ProductFeedsPage,
      },
      {
        path: 'product-feed/:id',
        title: 'Product feed',
        resolve: { page: pageLayout('catalog-ops/feeds/product-feed') },
        loadComponent: async () =>
          (await import('@marketplace/catalog-ops/feeds/feature-product-feed'))
            .ProductFeedPage,
      },
      {
        path: 'add-a-product-feed',
        title: 'Add a product feed',
        resolve: { page: pageLayout('catalog-ops/feeds/add-a-product-feed') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/feeds/feature-add-a-product-feed'
            )
          ).AddAProductFeedPage,
      },
      {
        path: 'feed-freshness',
        title: 'Feed freshness',
        resolve: { page: pageLayout('catalog-ops/feeds/feed-freshness') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/feeds/feature-feed-freshness'
            )
          ).FeedFreshnessPage,
      },
      {
        path: 'map-feed-fields',
        title: 'Map feed fields',
        resolve: { page: pageLayout('catalog-ops/feeds/map-feed-fields') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/feeds/feature-map-feed-fields'
            )
          ).MapFeedFieldsPage,
      },
    ],
  },
];
