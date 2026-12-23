import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the home of a page show.
 * Only for people with `shipping-desk.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('shipping-desk/home'),
      permissionGuard('shipping-desk.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Parcels',
        resolve: { page: pageLayout('shipping-desk/home/parcels') },
        loadComponent: async () =>
          (await import('@marketplace/shipping-desk/home/feature-parcels'))
            .ParcelsPage,
      },
      {
        path: 'parcel-record/:id',
        title: 'Parcel record',
        resolve: { page: pageLayout('shipping-desk/home/parcel-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/home/feature-parcel-record'
            )
          ).ParcelRecordPage,
      },
      {
        path: 'create-a-shipment',
        title: 'Create a shipment',
        resolve: { page: pageLayout('shipping-desk/home/create-a-shipment') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/home/feature-create-a-shipment'
            )
          ).CreateAShipmentPage,
      },
      {
        path: 'shipping-today',
        title: 'Shipping today',
        resolve: { page: pageLayout('shipping-desk/home/shipping-today') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/home/feature-shipping-today'
            )
          ).ShippingTodayPage,
      },
      {
        path: 'print-labels-in-bulk',
        title: 'Print labels in bulk',
        resolve: {
          page: pageLayout('shipping-desk/home/print-labels-in-bulk'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/home/feature-print-labels-in-bulk'
            )
          ).PrintLabelsInBulkPage,
      },
    ],
  },
];
