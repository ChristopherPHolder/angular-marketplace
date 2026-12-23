import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who runs markets on the platform.
 * Only for people with `platform.clients.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('platform.clients.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Clients',
        resolve: { page: pageLayout('platform/clients/clients') },
        loadComponent: async () =>
          (await import('@marketplace/platform/clients/feature-clients'))
            .ClientsPage,
      },
      {
        path: 'client/:id',
        title: 'Client',
        resolve: { page: pageLayout('platform/clients/client') },
        loadComponent: async () =>
          (await import('@marketplace/platform/clients/feature-client'))
            .ClientPage,
      },
      {
        path: 'set-up-a-client',
        title: 'Set up a client',
        resolve: { page: pageLayout('platform/clients/set-up-a-client') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/platform/clients/feature-set-up-a-client'
            )
          ).SetUpAClientPage,
      },
    ],
  },
];
