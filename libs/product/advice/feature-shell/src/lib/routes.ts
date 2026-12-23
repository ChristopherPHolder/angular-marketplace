import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Finding what suits somebody.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/advice')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Find what suits me',
        resolve: { page: pageLayout('product/advice/find-what-suits-me') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product/advice/feature-find-what-suits-me'
            )
          ).FindWhatSuitsMePage,
      },
      {
        path: 'my-result',
        title: 'My result',
        resolve: { page: pageLayout('product/advice/my-result') },
        loadComponent: async () =>
          (await import('@marketplace/product/advice/feature-my-result'))
            .MyResultPage,
      },
    ],
  },
];
