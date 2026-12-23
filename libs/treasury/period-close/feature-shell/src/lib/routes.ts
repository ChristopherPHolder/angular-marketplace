import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Closing the books at the end of a month.
 * Only for people with `treasury.period-close.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('treasury/period-close'),
      permissionGuard('treasury.period-close.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Close checklists',
        resolve: { page: pageLayout('treasury/period-close/close-checklists') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/period-close/feature-close-checklists'
            )
          ).CloseChecklistsPage,
      },
      {
        path: 'close-task/:id',
        title: 'Close task',
        resolve: { page: pageLayout('treasury/period-close/close-task') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/period-close/feature-close-task'
            )
          ).CloseTaskPage,
      },
      {
        path: 'add-a-close-task',
        title: 'Add a close task',
        resolve: { page: pageLayout('treasury/period-close/add-a-close-task') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/period-close/feature-add-a-close-task'
            )
          ).AddACloseTaskPage,
      },
      {
        path: 'close-progress',
        title: 'Close progress',
        resolve: { page: pageLayout('treasury/period-close/close-progress') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/period-close/feature-close-progress'
            )
          ).CloseProgressPage,
      },
      {
        path: 'sign-off-a-period',
        title: 'Sign off a period',
        resolve: {
          page: pageLayout('treasury/period-close/sign-off-a-period'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/period-close/feature-sign-off-a-period'
            )
          ).SignOffAPeriodPage,
      },
    ],
  },
];
