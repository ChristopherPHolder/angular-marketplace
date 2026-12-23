import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Checking that goods are genuine.
 * Only for people with `quality.authentication-lab.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quality/authentication-lab'),
      permissionGuard('quality.authentication-lab.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Items to authenticate',
        resolve: {
          page: pageLayout('quality/authentication-lab/items-to-authenticate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/authentication-lab/feature-items-to-authenticate'
            )
          ).ItemsToAuthenticatePage,
      },
      {
        path: 'authentication-result/:id',
        title: 'Authentication result',
        resolve: {
          page: pageLayout('quality/authentication-lab/authentication-result'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/authentication-lab/feature-authentication-result'
            )
          ).AuthenticationResultPage,
      },
      {
        path: 'record-an-authentication',
        title: 'Record an authentication',
        resolve: {
          page: pageLayout(
            'quality/authentication-lab/record-an-authentication',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/authentication-lab/feature-record-an-authentication'
            )
          ).RecordAnAuthenticationPage,
      },
      {
        path: 'authenticity-rate',
        title: 'Authenticity rate',
        resolve: {
          page: pageLayout('quality/authentication-lab/authenticity-rate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/authentication-lab/feature-authenticity-rate'
            )
          ).AuthenticityRatePage,
      },
      {
        path: 'issue-an-authenticity-card',
        title: 'Issue an authenticity card',
        resolve: {
          page: pageLayout(
            'quality/authentication-lab/issue-an-authenticity-card',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/authentication-lab/feature-issue-an-authenticity-card'
            )
          ).IssueAnAuthenticityCardPage,
      },
    ],
  },
];
