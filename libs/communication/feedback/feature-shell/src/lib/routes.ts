import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What people think of the market.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('communication/feedback')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Give feedback',
        resolve: { page: pageLayout('communication/feedback/give-feedback') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/communication/feedback/feature-give-feedback'
            )
          ).GiveFeedbackPage,
      },
    ],
  },
];
