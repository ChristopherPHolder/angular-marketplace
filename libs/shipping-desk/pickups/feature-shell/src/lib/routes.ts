import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the pickups of a page show.
 * Only for people with `shipping-desk.pickups.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('shipping-desk/pickups'),
      permissionGuard('shipping-desk.pickups.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Carrier pickups',
        resolve: { page: pageLayout('shipping-desk/pickups/carrier-pickups') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/pickups/feature-carrier-pickups'
            )
          ).CarrierPickupsPage,
      },
      {
        path: 'carrier-pickup/:id',
        title: 'Carrier pickup',
        resolve: { page: pageLayout('shipping-desk/pickups/carrier-pickup') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/pickups/feature-carrier-pickup'
            )
          ).CarrierPickupPage,
      },
      {
        path: 'book-a-pickup',
        title: 'Book a pickup',
        resolve: { page: pageLayout('shipping-desk/pickups/book-a-pickup') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/pickups/feature-book-a-pickup'
            )
          ).BookAPickupPage,
      },
      {
        path: 'pickup-reliability',
        title: 'Pickup reliability',
        resolve: {
          page: pageLayout('shipping-desk/pickups/pickup-reliability'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/pickups/feature-pickup-reliability'
            )
          ).PickupReliabilityPage,
      },
      {
        path: 'change-a-pickup-window',
        title: 'Change a pickup window',
        resolve: {
          page: pageLayout('shipping-desk/pickups/change-a-pickup-window'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/pickups/feature-change-a-pickup-window'
            )
          ).ChangeAPickupWindowPage,
      },
    ],
  },
];
