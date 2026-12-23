import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Where a show is watched.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('live/room')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Watch a show',
        resolve: { page: pageLayout('live/room/watch-a-show') },
        loadComponent: async () =>
          (await import('@marketplace/live/room/feature-watch-a-show'))
            .WatchAShowPage,
      },
    ],
  },
];
