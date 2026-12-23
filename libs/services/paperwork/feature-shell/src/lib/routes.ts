import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Forms, offices and stamps.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('services/paperwork')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Paperwork help',
        resolve: { page: pageLayout('services/paperwork/paperwork-help') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/services/paperwork/feature-paperwork-help'
            )
          ).PaperworkHelpPage,
      },
      {
        path: 'my-paperwork/:id',
        title: 'My paperwork',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('services/paperwork/my-paperwork') },
        loadComponent: async () =>
          (await import('@marketplace/services/paperwork/feature-my-paperwork'))
            .MyPaperworkPage,
      },
    ],
  },
];
