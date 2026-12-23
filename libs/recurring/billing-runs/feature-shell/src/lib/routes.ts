import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Creating many invoices at once, on schedule.
 * Only for people with `recurring.billing-runs.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('recurring/billing-runs'),
      permissionGuard('recurring.billing-runs.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Billing runs',
        resolve: { page: pageLayout('recurring/billing-runs/billing-runs') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/billing-runs/feature-billing-runs'
            )
          ).BillingRunsPage,
      },
      {
        path: 'billing-run/:id',
        title: 'Billing run',
        resolve: { page: pageLayout('recurring/billing-runs/billing-run') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/billing-runs/feature-billing-run'
            )
          ).BillingRunPage,
      },
      {
        path: 'schedule-a-billing-run',
        title: 'Schedule a billing run',
        resolve: {
          page: pageLayout('recurring/billing-runs/schedule-a-billing-run'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/billing-runs/feature-schedule-a-billing-run'
            )
          ).ScheduleABillingRunPage,
      },
      {
        path: 'billing-calendar',
        title: 'Billing calendar',
        resolve: {
          page: pageLayout('recurring/billing-runs/billing-calendar'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/billing-runs/feature-billing-calendar'
            )
          ).BillingCalendarPage,
      },
      {
        path: 'rerun-failed-invoices',
        title: 'Rerun failed invoices',
        resolve: {
          page: pageLayout('recurring/billing-runs/rerun-failed-invoices'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/billing-runs/feature-rerun-failed-invoices'
            )
          ).RerunFailedInvoicesPage,
      },
    ],
  },
];
