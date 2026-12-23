import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Handing over something large in person.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('orders/handover'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Handover checklist',
        resolve: { page: pageLayout('orders/handover/handover-checklist') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/orders/handover/feature-handover-checklist'
            )
          ).HandoverChecklistPage,
      },
      {
        path: 'transfer-of-ownership',
        title: 'Transfer of ownership',
        resolve: { page: pageLayout('orders/handover/transfer-of-ownership') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/orders/handover/feature-transfer-of-ownership'
            )
          ).TransferOfOwnershipPage,
      },
    ],
  },
];
