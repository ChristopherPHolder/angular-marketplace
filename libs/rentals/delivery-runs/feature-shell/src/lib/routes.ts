import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Bringing rentals to people and fetching them again.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('rentals/delivery-runs'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rental deliveries',
        resolve: {
          page: pageLayout('rentals/delivery-runs/rental-deliveries'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/delivery-runs/feature-rental-deliveries'
            )
          ).RentalDeliveriesPage,
      },
      {
        path: 'rental-delivery/:id',
        title: 'Rental delivery',
        resolve: { page: pageLayout('rentals/delivery-runs/rental-delivery') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/delivery-runs/feature-rental-delivery'
            )
          ).RentalDeliveryPage,
      },
      {
        path: 'schedule-a-delivery-run',
        title: 'Schedule a delivery run',
        resolve: {
          page: pageLayout('rentals/delivery-runs/schedule-a-delivery-run'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/delivery-runs/feature-schedule-a-delivery-run'
            )
          ).ScheduleADeliveryRunPage,
      },
      {
        path: 'delivery-load',
        title: 'Delivery load',
        resolve: { page: pageLayout('rentals/delivery-runs/delivery-load') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/delivery-runs/feature-delivery-load'
            )
          ).DeliveryLoadPage,
      },
      {
        path: 'assign-a-driver',
        title: 'Assign a driver',
        resolve: { page: pageLayout('rentals/delivery-runs/assign-a-driver') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/delivery-runs/feature-assign-a-driver'
            )
          ).AssignADriverPage,
      },
    ],
  },
];
