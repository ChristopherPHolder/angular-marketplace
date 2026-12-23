import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What size somebody takes, and how to find out.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/sizes')],
    children: [
      {
        path: '',
        title: 'My sizes',
        resolve: { page: pageLayout('product/sizes/my-sizes') },
        loadComponent: async () =>
          (await import('@marketplace/product/sizes/feature-my-sizes'))
            .MySizesPage,
      },
      {
        path: 'find-my-size',
        title: 'Find my size',
        resolve: { page: pageLayout('product/sizes/find-my-size') },
        loadComponent: async () =>
          (await import('@marketplace/product/sizes/feature-find-my-size'))
            .FindMySizePage,
      },
    ],
  },
];
