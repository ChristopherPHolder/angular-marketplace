import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Money set aside for claims not yet paid.
 * Only for people with `insurance.reserves.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insurance/reserves'),
      permissionGuard('insurance.reserves.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Claim reserves',
        resolve: { page: pageLayout('insurance/reserves/claim-reserves') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/reserves/feature-claim-reserves'
            )
          ).ClaimReservesPage,
      },
      {
        path: 'claim-reserve/:id',
        title: 'Claim reserve',
        resolve: { page: pageLayout('insurance/reserves/claim-reserve') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/reserves/feature-claim-reserve'
            )
          ).ClaimReservePage,
      },
      {
        path: 'adjust-a-reserve',
        title: 'Adjust a reserve',
        resolve: { page: pageLayout('insurance/reserves/adjust-a-reserve') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/reserves/feature-adjust-a-reserve'
            )
          ).AdjustAReservePage,
      },
      {
        path: 'reserve-development',
        title: 'Reserve development',
        resolve: { page: pageLayout('insurance/reserves/reserve-development') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/reserves/feature-reserve-development'
            )
          ).ReserveDevelopmentPage,
      },
      {
        path: 'close-a-reserve-period',
        title: 'Close a reserve period',
        resolve: {
          page: pageLayout('insurance/reserves/close-a-reserve-period'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/reserves/feature-close-a-reserve-period'
            )
          ).CloseAReservePeriodPage,
      },
    ],
  },
];
