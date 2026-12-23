import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Orders placed months before the goods exist.
 * Only for people with `wholesale.pre-season.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('wholesale/pre-season'),
      permissionGuard('wholesale.pre-season.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Season orders',
        resolve: { page: pageLayout('wholesale/pre-season/season-orders') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/pre-season/feature-season-orders'
            )
          ).SeasonOrdersPage,
      },
      {
        path: 'season-order/:id',
        title: 'Season order',
        resolve: { page: pageLayout('wholesale/pre-season/season-order') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/pre-season/feature-season-order'
            )
          ).SeasonOrderPage,
      },
      {
        path: 'book-a-season-order',
        title: 'Book a season order',
        resolve: {
          page: pageLayout('wholesale/pre-season/book-a-season-order'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/pre-season/feature-book-a-season-order'
            )
          ).BookASeasonOrderPage,
      },
      {
        path: 'booking-progress',
        title: 'Booking progress',
        resolve: { page: pageLayout('wholesale/pre-season/booking-progress') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/pre-season/feature-booking-progress'
            )
          ).BookingProgressPage,
      },
      {
        path: 'amend-before-cut-off',
        title: 'Amend before cut-off',
        resolve: {
          page: pageLayout('wholesale/pre-season/amend-before-cut-off'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/pre-season/feature-amend-before-cut-off'
            )
          ).AmendBeforeCutOffPage,
      },
    ],
  },
];
