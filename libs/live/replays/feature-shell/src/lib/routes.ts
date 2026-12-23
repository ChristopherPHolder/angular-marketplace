import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Shows you missed.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('live/replays')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Replays',
        resolve: { page: pageLayout('live/replays/replays') },
        loadComponent: async () =>
          (await import('@marketplace/live/replays/feature-replays'))
            .ReplaysPage,
      },
      {
        path: 'replay/:id',
        title: 'Replay',
        resolve: { page: pageLayout('live/replays/replay') },
        loadComponent: async () =>
          (await import('@marketplace/live/replays/feature-replay')).ReplayPage,
      },
    ],
  },
];
