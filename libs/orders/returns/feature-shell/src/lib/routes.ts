import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Sending something back.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('orders/returns'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Start a return',
        resolve: { page: pageLayout('orders/returns/start-a-return') },
        loadComponent: async () =>
          (await import('@marketplace/orders/returns/feature-start-a-return'))
            .StartAReturnPage,
      },
      {
        path: 'return-label/:id',
        title: 'Return label',
        resolve: { page: pageLayout('orders/returns/return-label') },
        loadComponent: async () =>
          (await import('@marketplace/orders/returns/feature-return-label'))
            .ReturnLabelPage,
      },
    ],
  },
];
