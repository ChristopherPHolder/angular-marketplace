import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Little games that hand out offers.
 * Only for people with `marketing.spin-and-win.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/spin-and-win'),
      permissionGuard('marketing.spin-and-win.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Games',
        resolve: { page: pageLayout('marketing/spin-and-win/games') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/spin-and-win/feature-games'))
            .GamesPage,
      },
      {
        path: 'game-editor/:id',
        title: 'Game editor',
        resolve: { page: pageLayout('marketing/spin-and-win/game-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/spin-and-win/feature-game-editor'
            )
          ).GameEditorPage,
      },
    ],
  },
];
