import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Visits people arranged.
 * Only for people with `stores.appointments.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('stores/appointments'),
      permissionGuard('stores.appointments.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Store appointments',
        resolve: { page: pageLayout('stores/appointments/store-appointments') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/stores/appointments/feature-store-appointments'
            )
          ).StoreAppointmentsPage,
      },
      {
        path: 'store-appointment/:id',
        title: 'Store appointment',
        resolve: { page: pageLayout('stores/appointments/store-appointment') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/stores/appointments/feature-store-appointment'
            )
          ).StoreAppointmentPage,
      },
    ],
  },
];
