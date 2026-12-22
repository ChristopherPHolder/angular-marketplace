import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Holding something for a while.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('purchase/reservations'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Reserve',
        resolve: { page: pageLayout('purchase/reservations/reserve') },
        loadComponent: async () =>
          (await import('@marketplace/purchase/reservations/feature-reserve'))
            .ReservePage,
      },
      {
        path: 'my-reservations',
        title: 'My reservations',
        resolve: { page: pageLayout('purchase/reservations/my-reservations') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchase/reservations/feature-my-reservations'
            )
          ).MyReservationsPage,
      },
    ],
  },
];
