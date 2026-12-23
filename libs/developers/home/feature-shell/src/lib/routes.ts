import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Where people who build on the market start.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('developers/home'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Developer home',
        resolve: { page: pageLayout('developers/home/developer-home') },
        loadComponent: async () =>
          (await import('@marketplace/developers/home/feature-developer-home'))
            .DeveloperHomePage,
      },
    ],
  },
];
