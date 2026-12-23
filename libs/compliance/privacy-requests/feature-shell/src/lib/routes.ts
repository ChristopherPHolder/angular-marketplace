import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * People asking about their data.
 * Only for people with `compliance.privacy-requests.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('compliance/privacy-requests'),
      permissionGuard('compliance.privacy-requests.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Privacy requests',
        resolve: {
          page: pageLayout('compliance/privacy-requests/privacy-requests'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/privacy-requests/feature-privacy-requests'
            )
          ).PrivacyRequestsPage,
      },
      {
        path: 'privacy-request/:id',
        title: 'Privacy request',
        resolve: {
          page: pageLayout('compliance/privacy-requests/privacy-request'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/privacy-requests/feature-privacy-request'
            )
          ).PrivacyRequestPage,
      },
    ],
  },
];
