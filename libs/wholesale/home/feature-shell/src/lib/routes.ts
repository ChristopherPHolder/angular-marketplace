import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Orders from dealers, and what holds them back today.
 * Only for people with `wholesale.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('wholesale/home'),
      permissionGuard('wholesale.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Wholesale orders',
        resolve: { page: pageLayout('wholesale/home/wholesale-orders') },
        loadComponent: async () =>
          (await import('@marketplace/wholesale/home/feature-wholesale-orders'))
            .WholesaleOrdersPage,
      },
      {
        path: 'wholesale-order/:id',
        title: 'Wholesale order',
        resolve: { page: pageLayout('wholesale/home/wholesale-order') },
        loadComponent: async () =>
          (await import('@marketplace/wholesale/home/feature-wholesale-order'))
            .WholesaleOrderPage,
      },
      {
        path: 'key-in-a-wholesale-order',
        title: 'Key in a wholesale order',
        resolve: {
          page: pageLayout('wholesale/home/key-in-a-wholesale-order'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/home/feature-key-in-a-wholesale-order'
            )
          ).KeyInAWholesaleOrderPage,
      },
      {
        path: 'wholesale-today',
        title: 'Wholesale today',
        resolve: { page: pageLayout('wholesale/home/wholesale-today') },
        loadComponent: async () =>
          (await import('@marketplace/wholesale/home/feature-wholesale-today'))
            .WholesaleTodayPage,
      },
      {
        path: 'release-held-orders',
        title: 'Release held orders',
        resolve: { page: pageLayout('wholesale/home/release-held-orders') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/home/feature-release-held-orders'
            )
          ).ReleaseHeldOrdersPage,
      },
    ],
  },
];
