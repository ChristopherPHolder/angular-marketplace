import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * When subscribed goods are sent.
 * Only for people with `recurring.delivery-schedules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('recurring/delivery-schedules'),
      permissionGuard('recurring.delivery-schedules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Delivery schedules',
        resolve: {
          page: pageLayout('recurring/delivery-schedules/delivery-schedules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/delivery-schedules/feature-delivery-schedules'
            )
          ).DeliverySchedulesPage,
      },
      {
        path: 'delivery-schedule/:id',
        title: 'Delivery schedule',
        resolve: {
          page: pageLayout('recurring/delivery-schedules/delivery-schedule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/delivery-schedules/feature-delivery-schedule'
            )
          ).DeliverySchedulePage,
      },
      {
        path: 'change-a-schedule',
        title: 'Change a schedule',
        resolve: {
          page: pageLayout('recurring/delivery-schedules/change-a-schedule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/delivery-schedules/feature-change-a-schedule'
            )
          ).ChangeASchedulePage,
      },
      {
        path: 'upcoming-volume',
        title: 'Upcoming volume',
        resolve: {
          page: pageLayout('recurring/delivery-schedules/upcoming-volume'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/delivery-schedules/feature-upcoming-volume'
            )
          ).UpcomingVolumePage,
      },
      {
        path: 'skip-a-delivery',
        title: 'Skip a delivery',
        resolve: {
          page: pageLayout('recurring/delivery-schedules/skip-a-delivery'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/delivery-schedules/feature-skip-a-delivery'
            )
          ).SkipADeliveryPage,
      },
    ],
  },
];
