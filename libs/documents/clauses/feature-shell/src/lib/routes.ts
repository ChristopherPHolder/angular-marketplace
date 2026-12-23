import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Wordings that were checked once and can be used again.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('documents/clauses'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Clauses',
        resolve: { page: pageLayout('documents/clauses/clauses') },
        loadComponent: async () =>
          (await import('@marketplace/documents/clauses/feature-clauses'))
            .ClausesPage,
      },
      {
        path: 'clause-editor',
        title: 'Clause editor',
        resolve: { page: pageLayout('documents/clauses/clause-editor') },
        loadComponent: async () =>
          (await import('@marketplace/documents/clauses/feature-clause-editor'))
            .ClauseEditorPage,
      },
    ],
  },
];
