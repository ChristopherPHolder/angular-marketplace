import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What comes first.
 * Only for people with `studio.search-tuning.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.search-tuning.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ranking',
        resolve: { page: pageLayout('studio/search-tuning/ranking') },
        loadComponent: async () =>
          (await import('@marketplace/studio/search-tuning/feature-ranking'))
            .RankingPage,
      },
      {
        path: 'synonyms',
        title: 'Synonyms',
        resolve: { page: pageLayout('studio/search-tuning/synonyms') },
        loadComponent: async () =>
          (await import('@marketplace/studio/search-tuning/feature-synonyms'))
            .SynonymsPage,
      },
    ],
  },
];
