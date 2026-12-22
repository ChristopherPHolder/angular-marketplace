import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What comes again by itself.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('purchase/subscriptions'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Subscriptions',
        resolve: { page: pageLayout('purchase/subscriptions/subscriptions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchase/subscriptions/feature-subscriptions'
            )
          ).SubscriptionsPage,
      },
      {
        path: 'subscription/:id',
        title: 'Subscription',
        resolve: { page: pageLayout('purchase/subscriptions/subscription') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchase/subscriptions/feature-subscription'
            )
          ).SubscriptionPage,
      },
    ],
  },
];
