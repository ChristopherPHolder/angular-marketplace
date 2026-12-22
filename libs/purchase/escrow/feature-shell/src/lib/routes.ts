import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Money that waits until both sides are happy.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('purchase/escrow'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Escrow status',
        resolve: { page: pageLayout('purchase/escrow/escrow-status') },
        loadComponent: async () =>
          (await import('@marketplace/purchase/escrow/feature-escrow-status'))
            .EscrowStatusPage,
      },
    ],
  },
];
