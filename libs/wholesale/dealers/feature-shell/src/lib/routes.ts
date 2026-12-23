import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The businesses that may buy in quantity.
 * Only for people with `wholesale.dealers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('wholesale/dealers'),
      permissionGuard('wholesale.dealers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Dealers',
        resolve: { page: pageLayout('wholesale/dealers/dealers') },
        loadComponent: async () =>
          (await import('@marketplace/wholesale/dealers/feature-dealers'))
            .DealersPage,
      },
      {
        path: 'dealer-profile/:id',
        title: 'Dealer profile',
        resolve: { page: pageLayout('wholesale/dealers/dealer-profile') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/dealers/feature-dealer-profile'
            )
          ).DealerProfilePage,
      },
      {
        path: 'appoint-a-dealer',
        title: 'Appoint a dealer',
        resolve: { page: pageLayout('wholesale/dealers/appoint-a-dealer') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/dealers/feature-appoint-a-dealer'
            )
          ).AppointADealerPage,
      },
      {
        path: 'dealer-network',
        title: 'Dealer network',
        resolve: { page: pageLayout('wholesale/dealers/dealer-network') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/dealers/feature-dealer-network'
            )
          ).DealerNetworkPage,
      },
      {
        path: 'change-a-dealer-level',
        title: 'Change a dealer level',
        resolve: {
          page: pageLayout('wholesale/dealers/change-a-dealer-level'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/dealers/feature-change-a-dealer-level'
            )
          ).ChangeADealerLevelPage,
      },
    ],
  },
];
