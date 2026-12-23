import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * How to build on the market.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('developers/docs')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Developer guides',
        resolve: { page: pageLayout('developers/docs/developer-guides') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/docs/feature-developer-guides'
            )
          ).DeveloperGuidesPage,
      },
      {
        path: 'developer-guide/:id',
        title: 'Developer guide',
        resolve: { page: pageLayout('developers/docs/developer-guide') },
        loadComponent: async () =>
          (await import('@marketplace/developers/docs/feature-developer-guide'))
            .DeveloperGuidePage,
      },
      {
        path: 'changelog',
        title: 'Changelog',
        resolve: { page: pageLayout('developers/docs/changelog') },
        loadComponent: async () =>
          (await import('@marketplace/developers/docs/feature-changelog'))
            .ChangelogPage,
      },
    ],
  },
];
