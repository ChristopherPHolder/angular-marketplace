import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What happens where people meet.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('discovery/events')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Event calendar',
        resolve: { page: pageLayout('discovery/events/event-calendar') },
        loadComponent: async () =>
          (await import('@marketplace/discovery/events/feature-event-calendar'))
            .EventCalendarPage,
      },
      {
        path: 'event/:id',
        title: 'Event',
        resolve: { page: pageLayout('discovery/events/event') },
        loadComponent: async () =>
          (await import('@marketplace/discovery/events/feature-event'))
            .EventPage,
      },
    ],
  },
];
