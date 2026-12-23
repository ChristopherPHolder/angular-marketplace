import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who is signed in right now.
 * Only for people with `identity.sessions.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('identity/sessions'),
      permissionGuard('identity.sessions.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Active sessions',
        resolve: { page: pageLayout('identity/sessions/active-sessions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/sessions/feature-active-sessions'
            )
          ).ActiveSessionsPage,
      },
      {
        path: 'session-detail/:id',
        title: 'Session detail',
        resolve: { page: pageLayout('identity/sessions/session-detail') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/sessions/feature-session-detail'
            )
          ).SessionDetailPage,
      },
      {
        path: 'set-session-rules',
        title: 'Set session rules',
        resolve: { page: pageLayout('identity/sessions/set-session-rules') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/sessions/feature-set-session-rules'
            )
          ).SetSessionRulesPage,
      },
      {
        path: 'session-map',
        title: 'Session map',
        resolve: { page: pageLayout('identity/sessions/session-map') },
        loadComponent: async () =>
          (await import('@marketplace/identity/sessions/feature-session-map'))
            .SessionMapPage,
      },
      {
        path: 'end-sessions-in-bulk',
        title: 'End sessions in bulk',
        resolve: { page: pageLayout('identity/sessions/end-sessions-in-bulk') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/sessions/feature-end-sessions-in-bulk'
            )
          ).EndSessionsInBulkPage,
      },
    ],
  },
];
