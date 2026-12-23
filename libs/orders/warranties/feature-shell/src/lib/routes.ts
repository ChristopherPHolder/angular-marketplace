import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What is still covered.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('orders/warranties'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Warranties',
        resolve: { page: pageLayout('orders/warranties/warranties') },
        loadComponent: async () =>
          (await import('@marketplace/orders/warranties/feature-warranties'))
            .WarrantiesPage,
      },
    ],
  },
];
