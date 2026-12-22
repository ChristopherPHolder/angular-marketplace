import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What somebody is about to buy.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('purchase/bag')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Bag',
        resolve: { page: pageLayout('purchase/bag/bag') },
        loadComponent: async () =>
          (await import('@marketplace/purchase/bag/feature-bag')).BagPage,
      },
    ],
  },
];
