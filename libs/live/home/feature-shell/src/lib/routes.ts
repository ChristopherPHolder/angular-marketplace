import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Selling live, with everybody watching.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('live/home')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Live now',
        resolve: { page: pageLayout('live/home/live-now') },
        loadComponent: async () =>
          (await import('@marketplace/live/home/feature-live-now')).LiveNowPage,
      },
    ],
  },
];
