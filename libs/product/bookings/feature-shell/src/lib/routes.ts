import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Booking a time or a place.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/bookings')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Book',
        resolve: { page: pageLayout('product/bookings/book') },
        loadComponent: async () =>
          (await import('@marketplace/product/bookings/feature-book')).BookPage,
      },
      {
        path: 'my-bookings',
        title: 'My bookings',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('product/bookings/my-bookings') },
        loadComponent: async () =>
          (await import('@marketplace/product/bookings/feature-my-bookings'))
            .MyBookingsPage,
      },
      {
        path: 'booking/:id',
        title: 'Booking',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('product/bookings/booking') },
        loadComponent: async () =>
          (await import('@marketplace/product/bookings/feature-booking'))
            .BookingPage,
      },
    ],
  },
];
