import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * When prepaid money counts as revenue.
 * Only for people with `recurring.revenue-schedules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('recurring/revenue-schedules'),
      permissionGuard('recurring.revenue-schedules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Revenue schedules',
        resolve: {
          page: pageLayout('recurring/revenue-schedules/revenue-schedules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/revenue-schedules/feature-revenue-schedules'
            )
          ).RevenueSchedulesPage,
      },
      {
        path: 'revenue-schedule/:id',
        title: 'Revenue schedule',
        resolve: {
          page: pageLayout('recurring/revenue-schedules/revenue-schedule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/revenue-schedules/feature-revenue-schedule'
            )
          ).RevenueSchedulePage,
      },
      {
        path: 'adjust-a-schedule',
        title: 'Adjust a schedule',
        resolve: {
          page: pageLayout('recurring/revenue-schedules/adjust-a-schedule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/revenue-schedules/feature-adjust-a-schedule'
            )
          ).AdjustASchedulePage,
      },
      {
        path: 'deferred-revenue',
        title: 'Deferred revenue',
        resolve: {
          page: pageLayout('recurring/revenue-schedules/deferred-revenue'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/revenue-schedules/feature-deferred-revenue'
            )
          ).DeferredRevenuePage,
      },
      {
        path: 'close-a-revenue-month',
        title: 'Close a revenue month',
        resolve: {
          page: pageLayout('recurring/revenue-schedules/close-a-revenue-month'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/revenue-schedules/feature-close-a-revenue-month'
            )
          ).CloseARevenueMonthPage,
      },
    ],
  },
];
