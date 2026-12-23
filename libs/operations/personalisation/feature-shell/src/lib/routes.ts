import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/** Groups and what people get. Looking and changing take different permissions. */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.personalisation.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Personalisation',
        resolve: { page: pageLayout('operations/personalisation/groups') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/personalisation/feature-groups'
            )
          ).GroupsPage,
      },
      {
        path: 'group/:id',
        title: 'Group',
        resolve: { page: pageLayout('operations/personalisation/group') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/personalisation/feature-group'
            )
          ).GroupPage,
      },
      {
        path: 'person-settings/:id',
        title: 'What a person gets',
        resolve: {
          page: pageLayout('operations/personalisation/person-settings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/personalisation/feature-person-settings'
            )
          ).PersonSettingsPage,
      },
    ],
  },
];
