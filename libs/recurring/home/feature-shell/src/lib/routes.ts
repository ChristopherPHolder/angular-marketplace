import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Everything customers pay for again and again.
 * Only for people with `recurring.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('recurring/home'),
      permissionGuard('recurring.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Subscriptions',
        resolve: { page: pageLayout('recurring/home/subscriptions') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/home/feature-subscriptions'))
            .SubscriptionsPage,
      },
      {
        path: 'subscription-file/:id',
        title: 'Subscription file',
        resolve: { page: pageLayout('recurring/home/subscription-file') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/home/feature-subscription-file'
            )
          ).SubscriptionFilePage,
      },
      {
        path: 'start-a-subscription',
        title: 'Start a subscription',
        resolve: { page: pageLayout('recurring/home/start-a-subscription') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/home/feature-start-a-subscription'
            )
          ).StartASubscriptionPage,
      },
      {
        path: 'recurring-overview',
        title: 'Recurring overview',
        resolve: { page: pageLayout('recurring/home/recurring-overview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/home/feature-recurring-overview'
            )
          ).RecurringOverviewPage,
      },
      {
        path: 'change-a-subscription-in-bulk',
        title: 'Change a subscription in bulk',
        resolve: {
          page: pageLayout('recurring/home/change-a-subscription-in-bulk'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/home/feature-change-a-subscription-in-bulk'
            )
          ).ChangeASubscriptionInBulkPage,
      },
    ],
  },
];
