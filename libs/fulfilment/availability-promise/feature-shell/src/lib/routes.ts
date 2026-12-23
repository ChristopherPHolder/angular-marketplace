import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the availability promise of a page show.
 * Only for people with `fulfilment.availability-promise.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fulfilment/availability-promise'),
      permissionGuard('fulfilment.availability-promise.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Availability pools',
        resolve: {
          page: pageLayout(
            'fulfilment/availability-promise/availability-pools',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/availability-promise/feature-availability-pools'
            )
          ).AvailabilityPoolsPage,
      },
      {
        path: 'availability-pool/:id',
        title: 'Availability pool',
        resolve: {
          page: pageLayout('fulfilment/availability-promise/availability-pool'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/availability-promise/feature-availability-pool'
            )
          ).AvailabilityPoolPage,
      },
      {
        path: 'set-safety-stock',
        title: 'Set safety stock',
        resolve: {
          page: pageLayout('fulfilment/availability-promise/set-safety-stock'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/availability-promise/feature-set-safety-stock'
            )
          ).SetSafetyStockPage,
      },
      {
        path: 'promise-accuracy',
        title: 'Promise accuracy',
        resolve: {
          page: pageLayout('fulfilment/availability-promise/promise-accuracy'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/availability-promise/feature-promise-accuracy'
            )
          ).PromiseAccuracyPage,
      },
      {
        path: 'block-stock-for-a-channel',
        title: 'Block stock for a channel',
        resolve: {
          page: pageLayout(
            'fulfilment/availability-promise/block-stock-for-a-channel',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/availability-promise/feature-block-stock-for-a-channel'
            )
          ).BlockStockForAChannelPage,
      },
    ],
  },
];
