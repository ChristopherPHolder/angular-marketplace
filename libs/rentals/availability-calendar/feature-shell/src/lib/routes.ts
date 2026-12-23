import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What is free, what is taken, and when.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('rentals/availability-calendar'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Reservations ahead',
        resolve: {
          page: pageLayout('rentals/availability-calendar/reservations-ahead'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/availability-calendar/feature-reservations-ahead'
            )
          ).ReservationsAheadPage,
      },
      {
        path: 'reservation/:id',
        title: 'Reservation',
        resolve: {
          page: pageLayout('rentals/availability-calendar/reservation'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/availability-calendar/feature-reservation'
            )
          ).ReservationPage,
      },
      {
        path: 'reserve-an-asset',
        title: 'Reserve an asset',
        resolve: {
          page: pageLayout('rentals/availability-calendar/reserve-an-asset'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/availability-calendar/feature-reserve-an-asset'
            )
          ).ReserveAnAssetPage,
      },
      {
        path: 'occupancy',
        title: 'Occupancy',
        resolve: {
          page: pageLayout('rentals/availability-calendar/occupancy'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/availability-calendar/feature-occupancy'
            )
          ).OccupancyPage,
      },
      {
        path: 'block-dates',
        title: 'Block dates',
        resolve: {
          page: pageLayout('rentals/availability-calendar/block-dates'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/availability-calendar/feature-block-dates'
            )
          ).BlockDatesPage,
      },
    ],
  },
];
