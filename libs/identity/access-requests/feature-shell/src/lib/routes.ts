import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Asking for more rights.
 * Only for people with `identity.access-requests.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('identity/access-requests'),
      permissionGuard('identity.access-requests.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Access requests',
        resolve: {
          page: pageLayout('identity/access-requests/access-requests'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/access-requests/feature-access-requests'
            )
          ).AccessRequestsPage,
      },
      {
        path: 'access-request/:id',
        title: 'Access request',
        resolve: {
          page: pageLayout('identity/access-requests/access-request'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/access-requests/feature-access-request'
            )
          ).AccessRequestPage,
      },
      {
        path: 'ask-for-access',
        title: 'Ask for access',
        resolve: {
          page: pageLayout('identity/access-requests/ask-for-access'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/access-requests/feature-ask-for-access'
            )
          ).AskForAccessPage,
      },
      {
        path: 'request-turnaround',
        title: 'Request turnaround',
        resolve: {
          page: pageLayout('identity/access-requests/request-turnaround'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/access-requests/feature-request-turnaround'
            )
          ).RequestTurnaroundPage,
      },
      {
        path: 'approve-access',
        title: 'Approve access',
        resolve: {
          page: pageLayout('identity/access-requests/approve-access'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/access-requests/feature-approve-access'
            )
          ).ApproveAccessPage,
      },
    ],
  },
];
