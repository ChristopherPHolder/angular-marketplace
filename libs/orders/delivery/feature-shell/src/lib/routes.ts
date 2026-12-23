import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Where a parcel is.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('orders/delivery'), signedInGuard],
    children: [
      {
        path: 'delivery-preferences',
        title: 'Delivery preferences',
        resolve: { page: pageLayout('orders/delivery/delivery-preferences') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/orders/delivery/feature-delivery-preferences'
            )
          ).DeliveryPreferencesPage,
      },
      {
        // Everything on its way, or the parcels of one order: `?orderId=demo:4`.
        path: '',
        pathMatch: 'full',
        title: 'Track a delivery',
        resolve: { page: pageLayout('orders/delivery/track-delivery') },
        loadComponent: async () =>
          (await import('@marketplace/orders/delivery/feature-track-delivery'))
            .TrackDeliveryPage,
      },
      {
        path: ':id',
        title: 'Track a delivery',
        resolve: { page: pageLayout('orders/delivery/track-delivery') },
        loadComponent: async () =>
          (await import('@marketplace/orders/delivery/feature-track-delivery'))
            .TrackDeliveryPage,
      },
    ],
  },
];
