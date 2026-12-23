import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What programs asked for, and what they got.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('developers/request-log'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Request log',
        resolve: { page: pageLayout('developers/request-log/request-log') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/request-log/feature-request-log'
            )
          ).RequestLogPage,
      },
      {
        path: 'request-details/:id',
        title: 'Request details',
        resolve: { page: pageLayout('developers/request-log/request-details') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/request-log/feature-request-details'
            )
          ).RequestDetailsPage,
      },
    ],
  },
];
