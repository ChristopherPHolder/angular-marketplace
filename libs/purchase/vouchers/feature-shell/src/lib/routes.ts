import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Codes that make something cheaper.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('purchase/vouchers')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Vouchers',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('purchase/vouchers/vouchers') },
        loadComponent: async () =>
          (await import('@marketplace/purchase/vouchers/feature-vouchers'))
            .VouchersPage,
      },
    ],
  },
];
