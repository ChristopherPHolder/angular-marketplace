import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * A few listings side by side.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('discovery/compare')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Compare',
        resolve: { page: pageLayout('discovery/compare/compare') },
        loadComponent: async () =>
          (await import('@marketplace/discovery/compare/feature-compare'))
            .ComparePage,
      },
    ],
  },
];
