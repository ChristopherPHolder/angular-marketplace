import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * A few questions instead of a search field.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('search/guided-search')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Help me choose',
        resolve: { page: pageLayout('search/guided-search/help-me-choose') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/search/guided-search/feature-help-me-choose'
            )
          ).HelpMeChoosePage,
      },
    ],
  },
];
