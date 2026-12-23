import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the carriers of a page show.
 * Only for people with `shipping-desk.carriers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('shipping-desk/carriers'),
      permissionGuard('shipping-desk.carriers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Carriers',
        resolve: { page: pageLayout('shipping-desk/carriers/carriers') },
        loadComponent: async () =>
          (await import('@marketplace/shipping-desk/carriers/feature-carriers'))
            .CarriersPage,
      },
      {
        path: 'carrier-profile/:id',
        title: 'Carrier profile',
        resolve: { page: pageLayout('shipping-desk/carriers/carrier-profile') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/carriers/feature-carrier-profile'
            )
          ).CarrierProfilePage,
      },
      {
        path: 'add-a-carrier',
        title: 'Add a carrier',
        resolve: { page: pageLayout('shipping-desk/carriers/add-a-carrier') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/carriers/feature-add-a-carrier'
            )
          ).AddACarrierPage,
      },
      {
        path: 'carrier-mix',
        title: 'Carrier mix',
        resolve: { page: pageLayout('shipping-desk/carriers/carrier-mix') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/carriers/feature-carrier-mix'
            )
          ).CarrierMixPage,
      },
      {
        path: 'connect-a-carrier-account',
        title: 'Connect a carrier account',
        resolve: {
          page: pageLayout('shipping-desk/carriers/connect-a-carrier-account'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/carriers/feature-connect-a-carrier-account'
            )
          ).ConnectACarrierAccountPage,
      },
    ],
  },
];
