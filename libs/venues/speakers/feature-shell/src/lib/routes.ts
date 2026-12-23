import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who is on stage.
 * Only for people with `venues.speakers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('venues/speakers'),
      permissionGuard('venues.speakers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Speakers',
        resolve: { page: pageLayout('venues/speakers/speakers') },
        loadComponent: async () =>
          (await import('@marketplace/venues/speakers/feature-speakers'))
            .SpeakersPage,
      },
      {
        path: 'speaker/:id',
        title: 'Speaker',
        resolve: { page: pageLayout('venues/speakers/speaker') },
        loadComponent: async () =>
          (await import('@marketplace/venues/speakers/feature-speaker'))
            .SpeakerPage,
      },
      {
        path: 'call-for-talks',
        title: 'Call for talks',
        resolve: { page: pageLayout('venues/speakers/call-for-talks') },
        loadComponent: async () =>
          (await import('@marketplace/venues/speakers/feature-call-for-talks'))
            .CallForTalksPage,
      },
    ],
  },
];
