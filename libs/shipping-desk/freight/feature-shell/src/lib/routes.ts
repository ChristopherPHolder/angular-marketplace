import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Pallets and loads that don’t fit a parcel.
 * Only for people with `shipping-desk.freight.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('shipping-desk/freight'),
      permissionGuard('shipping-desk.freight.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Freight bookings',
        resolve: { page: pageLayout('shipping-desk/freight/freight-bookings') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/freight/feature-freight-bookings'
            )
          ).FreightBookingsPage,
      },
      {
        path: 'freight-booking/:id',
        title: 'Freight booking',
        resolve: { page: pageLayout('shipping-desk/freight/freight-booking') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/freight/feature-freight-booking'
            )
          ).FreightBookingPage,
      },
      {
        path: 'request-a-freight-quote',
        title: 'Request a freight quote',
        resolve: {
          page: pageLayout('shipping-desk/freight/request-a-freight-quote'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/freight/feature-request-a-freight-quote'
            )
          ).RequestAFreightQuotePage,
      },
      {
        path: 'freight-spend',
        title: 'Freight spend',
        resolve: { page: pageLayout('shipping-desk/freight/freight-spend') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/freight/feature-freight-spend'
            )
          ).FreightSpendPage,
      },
      {
        path: 'book-a-freight-slot',
        title: 'Book a freight slot',
        resolve: {
          page: pageLayout('shipping-desk/freight/book-a-freight-slot'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/freight/feature-book-a-freight-slot'
            )
          ).BookAFreightSlotPage,
      },
    ],
  },
];
