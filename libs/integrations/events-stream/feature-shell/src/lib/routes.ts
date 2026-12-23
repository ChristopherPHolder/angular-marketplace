import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Telling other systems when something happens.
 * Only for people with `integrations.events-stream.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('integrations/events-stream'),
      permissionGuard('integrations.events-stream.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Event types',
        resolve: { page: pageLayout('integrations/events-stream/event-types') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/events-stream/feature-event-types'
            )
          ).EventTypesPage,
      },
      {
        path: 'event-type/:id',
        title: 'Event type',
        resolve: { page: pageLayout('integrations/events-stream/event-type') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/events-stream/feature-event-type'
            )
          ).EventTypePage,
      },
      {
        path: 'subscribe-to-events',
        title: 'Subscribe to events',
        resolve: {
          page: pageLayout('integrations/events-stream/subscribe-to-events'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/events-stream/feature-subscribe-to-events'
            )
          ).SubscribeToEventsPage,
      },
      {
        path: 'delivery-lag',
        title: 'Delivery lag',
        resolve: {
          page: pageLayout('integrations/events-stream/delivery-lag'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/events-stream/feature-delivery-lag'
            )
          ).DeliveryLagPage,
      },
      {
        path: 'filter-a-subscription',
        title: 'Filter a subscription',
        resolve: {
          page: pageLayout('integrations/events-stream/filter-a-subscription'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/events-stream/feature-filter-a-subscription'
            )
          ).FilterASubscriptionPage,
      },
    ],
  },
];
