import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Things that must be safe to sell.
 * Only for people with `compliance.product-safety.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('compliance/product-safety'),
      permissionGuard('compliance.product-safety.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Safety checks',
        resolve: {
          page: pageLayout('compliance/product-safety/safety-checks'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/product-safety/feature-safety-checks'
            )
          ).SafetyChecksPage,
      },
      {
        path: 'check-an-item',
        title: 'Check an item',
        resolve: {
          page: pageLayout('compliance/product-safety/check-an-item'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/product-safety/feature-check-an-item'
            )
          ).CheckAnItemPage,
      },
    ],
  },
];
