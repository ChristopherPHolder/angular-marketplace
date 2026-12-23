import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Signs that a shop is in good standing.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('seller-success/account-health'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Health issues',
        resolve: {
          page: pageLayout('seller-success/account-health/health-issues'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/account-health/feature-health-issues'
            )
          ).HealthIssuesPage,
      },
      {
        path: 'health-issue/:id',
        title: 'Health issue',
        resolve: {
          page: pageLayout('seller-success/account-health/health-issue'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/account-health/feature-health-issue'
            )
          ).HealthIssuePage,
      },
      {
        path: 'appeal-a-health-issue',
        title: 'Appeal a health issue',
        resolve: {
          page: pageLayout(
            'seller-success/account-health/appeal-a-health-issue',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/account-health/feature-appeal-a-health-issue'
            )
          ).AppealAHealthIssuePage,
      },
      {
        path: 'account-health',
        title: 'Account health',
        resolve: {
          page: pageLayout('seller-success/account-health/account-health'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/account-health/feature-account-health'
            )
          ).AccountHealthPage,
      },
      {
        path: 'write-an-action-plan',
        title: 'Write an action plan',
        resolve: {
          page: pageLayout(
            'seller-success/account-health/write-an-action-plan',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/account-health/feature-write-an-action-plan'
            )
          ).WriteAnActionPlanPage,
      },
    ],
  },
];
