import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Areas with their own prices and days.
 * Only for people with `shipping-desk.zones.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('shipping-desk/zones'),
      permissionGuard('shipping-desk.zones.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Shipping zones',
        resolve: { page: pageLayout('shipping-desk/zones/shipping-zones') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/zones/feature-shipping-zones'
            )
          ).ShippingZonesPage,
      },
      {
        path: 'shipping-zone/:id',
        title: 'Shipping zone',
        resolve: { page: pageLayout('shipping-desk/zones/shipping-zone') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/zones/feature-shipping-zone'
            )
          ).ShippingZonePage,
      },
      {
        path: 'define-a-zone',
        title: 'Define a zone',
        resolve: { page: pageLayout('shipping-desk/zones/define-a-zone') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/zones/feature-define-a-zone'
            )
          ).DefineAZonePage,
      },
      {
        path: 'zone-coverage',
        title: 'Zone coverage',
        resolve: { page: pageLayout('shipping-desk/zones/zone-coverage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/zones/feature-zone-coverage'
            )
          ).ZoneCoveragePage,
      },
      {
        path: 'exclude-an-address',
        title: 'Exclude an address',
        resolve: { page: pageLayout('shipping-desk/zones/exclude-an-address') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/zones/feature-exclude-an-address'
            )
          ).ExcludeAnAddressPage,
      },
    ],
  },
];
