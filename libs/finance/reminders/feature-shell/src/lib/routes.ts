import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Asking kindly for money that is late.
 * Only for people with `finance.reminders.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('finance/reminders'),
      permissionGuard('finance.reminders.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Payment reminders',
        resolve: { page: pageLayout('finance/reminders/payment-reminders') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/finance/reminders/feature-payment-reminders'
            )
          ).PaymentRemindersPage,
      },
      {
        path: 'send-reminders',
        title: 'Send reminders',
        resolve: { page: pageLayout('finance/reminders/send-reminders') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/finance/reminders/feature-send-reminders'
            )
          ).SendRemindersPage,
      },
    ],
  },
];
