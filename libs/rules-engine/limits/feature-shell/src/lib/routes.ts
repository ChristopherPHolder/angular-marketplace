import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the limits of a page show.
 * Only for people with `rules-engine.limits.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rules-engine/limits'),
      permissionGuard('rules-engine.limits.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Purchase limits',
        resolve: { page: pageLayout('rules-engine/limits/purchase-limits') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/limits/feature-purchase-limits'
            )
          ).PurchaseLimitsPage,
      },
      {
        path: 'purchase-limit/:id',
        title: 'Purchase limit',
        resolve: { page: pageLayout('rules-engine/limits/purchase-limit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/limits/feature-purchase-limit'
            )
          ).PurchaseLimitPage,
      },
      {
        path: 'set-a-purchase-limit',
        title: 'Set a purchase limit',
        resolve: {
          page: pageLayout('rules-engine/limits/set-a-purchase-limit'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/limits/feature-set-a-purchase-limit'
            )
          ).SetAPurchaseLimitPage,
      },
      {
        path: 'limit-effect',
        title: 'Limit effect',
        resolve: { page: pageLayout('rules-engine/limits/limit-effect') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/limits/feature-limit-effect'
            )
          ).LimitEffectPage,
      },
      {
        path: 'unblock-a-shopper',
        title: 'Unblock a shopper',
        resolve: { page: pageLayout('rules-engine/limits/unblock-a-shopper') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/limits/feature-unblock-a-shopper'
            )
          ).UnblockAShopperPage,
      },
    ],
  },
];
