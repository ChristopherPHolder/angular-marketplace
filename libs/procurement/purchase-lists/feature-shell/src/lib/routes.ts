import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Lists of things bought again and again.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('procurement/purchase-lists'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Shared purchase lists',
        resolve: {
          page: pageLayout('procurement/purchase-lists/shared-purchase-lists'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/purchase-lists/feature-shared-purchase-lists'
            )
          ).SharedPurchaseListsPage,
      },
      {
        path: 'purchase-list/:id',
        title: 'Purchase list',
        resolve: {
          page: pageLayout('procurement/purchase-lists/purchase-list'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/purchase-lists/feature-purchase-list'
            )
          ).PurchaseListPage,
      },
      {
        path: 'build-a-purchase-list',
        title: 'Build a purchase list',
        resolve: {
          page: pageLayout('procurement/purchase-lists/build-a-purchase-list'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/purchase-lists/feature-build-a-purchase-list'
            )
          ).BuildAPurchaseListPage,
      },
      {
        path: 'list-usage',
        title: 'List usage',
        resolve: { page: pageLayout('procurement/purchase-lists/list-usage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/purchase-lists/feature-list-usage'
            )
          ).ListUsagePage,
      },
      {
        path: 'share-a-purchase-list',
        title: 'Share a purchase list',
        resolve: {
          page: pageLayout('procurement/purchase-lists/share-a-purchase-list'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/purchase-lists/feature-share-a-purchase-list'
            )
          ).ShareAPurchaseListPage,
      },
    ],
  },
];
