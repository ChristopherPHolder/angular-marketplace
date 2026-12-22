import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What buyers ask before they buy.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('listing/questions')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'All questions',
        resolve: { page: pageLayout('listing/questions/all-questions') },
        loadComponent: async () =>
          (await import('@marketplace/listing/questions/feature-all-questions'))
            .AllQuestionsPage,
      },
    ],
  },
];
