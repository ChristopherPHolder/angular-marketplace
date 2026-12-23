import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Places where goods are dropped off.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('procurement/delivery-points'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Delivery points',
        resolve: {
          page: pageLayout('procurement/delivery-points/delivery-points'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/delivery-points/feature-delivery-points'
            )
          ).DeliveryPointsPage,
      },
      {
        path: 'delivery-point/:id',
        title: 'Delivery point',
        resolve: {
          page: pageLayout('procurement/delivery-points/delivery-point'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/delivery-points/feature-delivery-point'
            )
          ).DeliveryPointPage,
      },
      {
        path: 'add-a-delivery-point',
        title: 'Add a delivery point',
        resolve: {
          page: pageLayout('procurement/delivery-points/add-a-delivery-point'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/delivery-points/feature-add-a-delivery-point'
            )
          ).AddADeliveryPointPage,
      },
      {
        path: 'delivery-point-usage',
        title: 'Delivery point usage',
        resolve: {
          page: pageLayout('procurement/delivery-points/delivery-point-usage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/delivery-points/feature-delivery-point-usage'
            )
          ).DeliveryPointUsagePage,
      },
      {
        path: 'book-a-delivery-slot',
        title: 'Book a delivery slot',
        resolve: {
          page: pageLayout('procurement/delivery-points/book-a-delivery-slot'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/delivery-points/feature-book-a-delivery-slot'
            )
          ).BookADeliverySlotPage,
      },
    ],
  },
];
