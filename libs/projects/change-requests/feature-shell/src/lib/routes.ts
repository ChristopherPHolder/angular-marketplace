import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Asking to change what was agreed.
 * Only for people with `projects.change-requests.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('projects/change-requests'),
      permissionGuard('projects.change-requests.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Project changes',
        resolve: {
          page: pageLayout('projects/change-requests/project-changes'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/change-requests/feature-project-changes'
            )
          ).ProjectChangesPage,
      },
      {
        path: 'project-change/:id',
        title: 'Project change',
        resolve: {
          page: pageLayout('projects/change-requests/project-change'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/change-requests/feature-project-change'
            )
          ).ProjectChangePage,
      },
      {
        path: 'request-a-change',
        title: 'Request a change',
        resolve: {
          page: pageLayout('projects/change-requests/request-a-change'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/change-requests/feature-request-a-change'
            )
          ).RequestAChangePage,
      },
      {
        path: 'change-impact',
        title: 'Change impact',
        resolve: { page: pageLayout('projects/change-requests/change-impact') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/change-requests/feature-change-impact'
            )
          ).ChangeImpactPage,
      },
      {
        path: 'decide-on-a-change',
        title: 'Decide on a change',
        resolve: {
          page: pageLayout('projects/change-requests/decide-on-a-change'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/change-requests/feature-decide-on-a-change'
            )
          ).DecideOnAChangePage,
      },
    ],
  },
];
