import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Events from the first idea to the last guest.
 * Only for people with `venues.events.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('venues/events'),
      permissionGuard('venues.events.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Events',
        resolve: { page: pageLayout('venues/events/events') },
        loadComponent: async () =>
          (await import('@marketplace/venues/events/feature-events'))
            .EventsPage,
      },
      {
        path: 'event-page/:id',
        title: 'Event page',
        resolve: { page: pageLayout('venues/events/event-page') },
        loadComponent: async () =>
          (await import('@marketplace/venues/events/feature-event-page'))
            .EventPagePage,
      },
      {
        path: 'plan-an-event',
        title: 'Plan an event',
        resolve: { page: pageLayout('venues/events/plan-an-event') },
        loadComponent: async () =>
          (await import('@marketplace/venues/events/feature-plan-an-event'))
            .PlanAnEventPage,
      },
    ],
  },
];
