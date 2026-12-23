import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Getting things on their way.
 * Only for people with `selling.shipping.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/shipping'),
      permissionGuard('selling.shipping.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Shipping profiles',
        resolve: { page: pageLayout('selling/shipping/shipping-profiles') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/shipping/feature-shipping-profiles'
            )
          ).ShippingProfilesPage,
      },
      {
        path: 'shipping-labels',
        title: 'Shipping labels',
        resolve: { page: pageLayout('selling/shipping/shipping-labels') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/shipping/feature-shipping-labels'
            )
          ).ShippingLabelsPage,
      },
    ],
  },
];
