import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the pickup network of a page show.
 * Only for people with `fulfilment.pickup-network.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fulfilment/pickup-network'),
      permissionGuard('fulfilment.pickup-network.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Pickup points',
        resolve: {
          page: pageLayout('fulfilment/pickup-network/pickup-points'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/pickup-network/feature-pickup-points'
            )
          ).PickupPointsPage,
      },
      {
        path: 'pickup-point/:id',
        title: 'Pickup point',
        resolve: { page: pageLayout('fulfilment/pickup-network/pickup-point') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/pickup-network/feature-pickup-point'
            )
          ).PickupPointPage,
      },
      {
        path: 'register-a-pickup-point',
        title: 'Register a pickup point',
        resolve: {
          page: pageLayout('fulfilment/pickup-network/register-a-pickup-point'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/pickup-network/feature-register-a-pickup-point'
            )
          ).RegisterAPickupPointPage,
      },
      {
        path: 'pickup-usage',
        title: 'Pickup usage',
        resolve: { page: pageLayout('fulfilment/pickup-network/pickup-usage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/pickup-network/feature-pickup-usage'
            )
          ).PickupUsagePage,
      },
      {
        path: 'change-pickup-hours',
        title: 'Change pickup hours',
        resolve: {
          page: pageLayout('fulfilment/pickup-network/change-pickup-hours'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/pickup-network/feature-change-pickup-hours'
            )
          ).ChangePickupHoursPage,
      },
    ],
  },
];
