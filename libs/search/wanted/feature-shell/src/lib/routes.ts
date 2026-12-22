import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What people are looking for themselves.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('search/wanted')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Wanted ads',
        resolve: { page: pageLayout('search/wanted/wanted-ads') },
        loadComponent: async () =>
          (await import('@marketplace/search/wanted/feature-wanted-ads'))
            .WantedAdsPage,
      },
      {
        path: 'wanted-ad/:id',
        title: 'Wanted ad',
        resolve: { page: pageLayout('search/wanted/wanted-ad') },
        loadComponent: async () =>
          (await import('@marketplace/search/wanted/feature-wanted-ad'))
            .WantedAdPage,
      },
      {
        path: 'post-a-wanted-ad',
        title: 'Post a wanted ad',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('search/wanted/post-a-wanted-ad') },
        loadComponent: async () =>
          (await import('@marketplace/search/wanted/feature-post-a-wanted-ad'))
            .PostAWantedAdPage,
      },
    ],
  },
];
