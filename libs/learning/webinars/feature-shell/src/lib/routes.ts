import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Learning together, live.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('learning/webinars'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Webinars',
        resolve: { page: pageLayout('learning/webinars/webinars') },
        loadComponent: async () =>
          (await import('@marketplace/learning/webinars/feature-webinars'))
            .WebinarsPage,
      },
      {
        path: 'webinar/:id',
        title: 'Webinar',
        resolve: { page: pageLayout('learning/webinars/webinar') },
        loadComponent: async () =>
          (await import('@marketplace/learning/webinars/feature-webinar'))
            .WebinarPage,
      },
      {
        path: 'webinar-room',
        title: 'Webinar room',
        resolve: { page: pageLayout('learning/webinars/webinar-room') },
        loadComponent: async () =>
          (await import('@marketplace/learning/webinars/feature-webinar-room'))
            .WebinarRoomPage,
      },
    ],
  },
];
