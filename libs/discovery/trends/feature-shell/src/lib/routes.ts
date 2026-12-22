import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What people look for right now.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('discovery/trends')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'What grows right now',
        resolve: { page: pageLayout('discovery/trends/trends') },
        loadComponent: async () =>
          (await import('@marketplace/discovery/trends/feature-trends'))
            .TrendsPage,
      },
    ],
  },
];
