import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * The programme of live shows.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('live/shows')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Shows',
        resolve: { page: pageLayout('live/shows/shows') },
        loadComponent: async () =>
          (await import('@marketplace/live/shows/feature-shows')).ShowsPage,
      },
      {
        path: 'show/:id',
        title: 'Show',
        resolve: { page: pageLayout('live/shows/show') },
        loadComponent: async () =>
          (await import('@marketplace/live/shows/feature-show')).ShowPage,
      },
    ],
  },
];
