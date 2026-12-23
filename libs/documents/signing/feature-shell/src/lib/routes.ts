import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Getting signatures.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('documents/signing'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sign',
        resolve: { page: pageLayout('documents/signing/sign') },
        loadComponent: async () =>
          (await import('@marketplace/documents/signing/feature-sign'))
            .SignPage,
      },
      {
        path: 'signing-order',
        title: 'Signing order',
        resolve: { page: pageLayout('documents/signing/signing-order') },
        loadComponent: async () =>
          (await import('@marketplace/documents/signing/feature-signing-order'))
            .SigningOrderPage,
      },
      {
        path: 'signing-status/:id',
        title: 'Signing status',
        resolve: { page: pageLayout('documents/signing/signing-status') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/documents/signing/feature-signing-status'
            )
          ).SigningStatusPage,
      },
    ],
  },
];
