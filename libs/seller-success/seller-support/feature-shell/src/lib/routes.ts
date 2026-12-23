import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Help from the people who run the market.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('seller-success/seller-support'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My support cases',
        resolve: {
          page: pageLayout('seller-success/seller-support/my-support-cases'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/seller-support/feature-my-support-cases'
            )
          ).MySupportCasesPage,
      },
      {
        path: 'my-support-case/:id',
        title: 'My support case',
        resolve: {
          page: pageLayout('seller-success/seller-support/my-support-case'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/seller-support/feature-my-support-case'
            )
          ).MySupportCasePage,
      },
      {
        path: 'open-a-support-case',
        title: 'Open a support case',
        resolve: {
          page: pageLayout('seller-success/seller-support/open-a-support-case'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/seller-support/feature-open-a-support-case'
            )
          ).OpenASupportCasePage,
      },
      {
        path: 'support-response',
        title: 'Support response',
        resolve: {
          page: pageLayout('seller-success/seller-support/support-response'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/seller-support/feature-support-response'
            )
          ).SupportResponsePage,
      },
      {
        path: 'escalate-a-case',
        title: 'Escalate a case',
        resolve: {
          page: pageLayout('seller-success/seller-support/escalate-a-case'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-success/seller-support/feature-escalate-a-case'
            )
          ).EscalateACasePage,
      },
    ],
  },
];
