import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * People who really know.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('community/experts')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ask an expert',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('community/experts/ask-an-expert') },
        loadComponent: async () =>
          (await import('@marketplace/community/experts/feature-ask-an-expert'))
            .AskAnExpertPage,
      },
      {
        path: 'expert/:id',
        title: 'Expert',
        resolve: { page: pageLayout('community/experts/expert') },
        loadComponent: async () =>
          (await import('@marketplace/community/experts/feature-expert'))
            .ExpertPage,
      },
    ],
  },
];
