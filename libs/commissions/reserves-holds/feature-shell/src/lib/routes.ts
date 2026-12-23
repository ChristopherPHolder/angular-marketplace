import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Money kept back for returns and disputes.
 * Only for people with `commissions.reserves-holds.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('commissions/reserves-holds'),
      permissionGuard('commissions.reserves-holds.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rolling reserves',
        resolve: {
          page: pageLayout('commissions/reserves-holds/rolling-reserves'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/reserves-holds/feature-rolling-reserves'
            )
          ).RollingReservesPage,
      },
      {
        path: 'rolling-reserve/:id',
        title: 'Rolling reserve',
        resolve: {
          page: pageLayout('commissions/reserves-holds/rolling-reserve'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/reserves-holds/feature-rolling-reserve'
            )
          ).RollingReservePage,
      },
      {
        path: 'set-a-reserve',
        title: 'Set a reserve',
        resolve: {
          page: pageLayout('commissions/reserves-holds/set-a-reserve'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/reserves-holds/feature-set-a-reserve'
            )
          ).SetAReservePage,
      },
      {
        path: 'reserve-exposure',
        title: 'Reserve exposure',
        resolve: {
          page: pageLayout('commissions/reserves-holds/reserve-exposure'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/reserves-holds/feature-reserve-exposure'
            )
          ).ReserveExposurePage,
      },
      {
        path: 'release-a-reserve',
        title: 'Release a reserve',
        resolve: {
          page: pageLayout('commissions/reserves-holds/release-a-reserve'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/reserves-holds/feature-release-a-reserve'
            )
          ).ReleaseAReservePage,
      },
    ],
  },
];
