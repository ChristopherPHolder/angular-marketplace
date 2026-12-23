import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Closing the books of a month.
 * Only for people with `finance.month-end.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('finance/month-end'),
      permissionGuard('finance.month-end.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Closing checklist',
        resolve: { page: pageLayout('finance/month-end/closing-checklist') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/finance/month-end/feature-closing-checklist'
            )
          ).ClosingChecklistPage,
      },
      {
        path: 'close-the-month',
        title: 'Close the month',
        resolve: { page: pageLayout('finance/month-end/close-the-month') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/finance/month-end/feature-close-the-month'
            )
          ).CloseTheMonthPage,
      },
    ],
  },
];
