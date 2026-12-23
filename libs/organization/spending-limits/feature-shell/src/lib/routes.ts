import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * How much people and units may spend.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('organization/spending-limits'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Spending limits',
        resolve: {
          page: pageLayout('organization/spending-limits/spending-limits'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/spending-limits/feature-spending-limits'
            )
          ).SpendingLimitsPage,
      },
      {
        path: 'spending-limit/:id',
        title: 'Spending limit',
        resolve: {
          page: pageLayout('organization/spending-limits/spending-limit'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/spending-limits/feature-spending-limit'
            )
          ).SpendingLimitPage,
      },
      {
        path: 'set-a-spending-limit',
        title: 'Set a spending limit',
        resolve: {
          page: pageLayout('organization/spending-limits/set-a-spending-limit'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/spending-limits/feature-set-a-spending-limit'
            )
          ).SetASpendingLimitPage,
      },
      {
        path: 'limit-usage',
        title: 'Limit usage',
        resolve: {
          page: pageLayout('organization/spending-limits/limit-usage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/spending-limits/feature-limit-usage'
            )
          ).LimitUsagePage,
      },
      {
        path: 'request-a-higher-limit',
        title: 'Request a higher limit',
        resolve: {
          page: pageLayout(
            'organization/spending-limits/request-a-higher-limit',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/spending-limits/feature-request-a-higher-limit'
            )
          ).RequestAHigherLimitPage,
      },
    ],
  },
];
