import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the cross sell of a page show.
 * Only for people with `merchandising.cross-sell.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('merchandising/cross-sell'),
      permissionGuard('merchandising.cross-sell.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Product pairings',
        resolve: {
          page: pageLayout('merchandising/cross-sell/product-pairings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/cross-sell/feature-product-pairings'
            )
          ).ProductPairingsPage,
      },
      {
        path: 'product-pairing/:id',
        title: 'Product pairing',
        resolve: {
          page: pageLayout('merchandising/cross-sell/product-pairing'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/cross-sell/feature-product-pairing'
            )
          ).ProductPairingPage,
      },
      {
        path: 'pair-products',
        title: 'Pair products',
        resolve: { page: pageLayout('merchandising/cross-sell/pair-products') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/cross-sell/feature-pair-products'
            )
          ).PairProductsPage,
      },
      {
        path: 'basket-affinity',
        title: 'Basket affinity',
        resolve: {
          page: pageLayout('merchandising/cross-sell/basket-affinity'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/cross-sell/feature-basket-affinity'
            )
          ).BasketAffinityPage,
      },
      {
        path: 'import-pairings',
        title: 'Import pairings',
        resolve: {
          page: pageLayout('merchandising/cross-sell/import-pairings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/cross-sell/feature-import-pairings'
            )
          ).ImportPairingsPage,
      },
    ],
  },
];
