import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Seeing what a person sees.
 * Only for people with `operations.support-access.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.support-access.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Request access to an account',
        resolve: {
          page: pageLayout(
            'operations/support-access/request-access-to-an-account',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/support-access/feature-request-access-to-an-account'
            )
          ).RequestAccessToAnAccountPage,
      },
      {
        path: 'access-log',
        title: 'Access log',
        resolve: { page: pageLayout('operations/support-access/access-log') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/support-access/feature-access-log'
            )
          ).AccessLogPage,
      },
    ],
  },
];
