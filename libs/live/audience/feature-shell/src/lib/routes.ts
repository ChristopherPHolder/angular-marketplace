import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What viewers want to know.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('live/audience')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Audience questions',
        resolve: { page: pageLayout('live/audience/audience-questions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/live/audience/feature-audience-questions'
            )
          ).AudienceQuestionsPage,
      },
      {
        path: 'audience-vote',
        title: 'Audience vote',
        resolve: { page: pageLayout('live/audience/audience-vote') },
        loadComponent: async () =>
          (await import('@marketplace/live/audience/feature-audience-vote'))
            .AudienceVotePage,
      },
    ],
  },
];
