import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Talking about what people like.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('community/forums')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Forums',
        resolve: { page: pageLayout('community/forums/forums') },
        loadComponent: async () =>
          (await import('@marketplace/community/forums/feature-forums'))
            .ForumsPage,
      },
      {
        path: 'thread/:id',
        title: 'Thread',
        resolve: { page: pageLayout('community/forums/thread') },
        loadComponent: async () =>
          (await import('@marketplace/community/forums/feature-thread'))
            .ThreadPage,
      },
      {
        path: 'start-a-thread',
        title: 'Start a thread',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('community/forums/start-a-thread') },
        loadComponent: async () =>
          (await import('@marketplace/community/forums/feature-start-a-thread'))
            .StartAThreadPage,
      },
    ],
  },
];
