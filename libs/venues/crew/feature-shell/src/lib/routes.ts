import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who works at an event.
 * Only for people with `venues.crew.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('venues/crew'), permissionGuard('venues.crew.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Crew plan',
        resolve: { page: pageLayout('venues/crew/crew-plan') },
        loadComponent: async () =>
          (await import('@marketplace/venues/crew/feature-crew-plan'))
            .CrewPlanPage,
      },
      {
        path: 'crew-briefing/:id',
        title: 'Crew briefing',
        resolve: { page: pageLayout('venues/crew/crew-briefing') },
        loadComponent: async () =>
          (await import('@marketplace/venues/crew/feature-crew-briefing'))
            .CrewBriefingPage,
      },
    ],
  },
];
