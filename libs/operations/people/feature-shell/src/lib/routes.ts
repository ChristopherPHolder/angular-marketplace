import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Everyone with an account.
 * Only for people with `operations.people.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.people.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'People',
        resolve: { page: pageLayout('operations/people/people') },
        loadComponent: async () =>
          (await import('@marketplace/operations/people/feature-people'))
            .PeoplePage,
      },
      {
        path: 'person/:id',
        title: 'Person',
        resolve: { page: pageLayout('operations/people/person') },
        loadComponent: async () =>
          (await import('@marketplace/operations/people/feature-person'))
            .PersonPage,
      },
    ],
  },
];
