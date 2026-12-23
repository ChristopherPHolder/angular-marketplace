import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Agreeing on the wording together.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('documents/negotiation'), signedInGuard],
    children: [
      {
        path: 'suggest-a-change',
        title: 'Suggest a change',
        resolve: { page: pageLayout('documents/negotiation/suggest-a-change') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/documents/negotiation/feature-suggest-a-change'
            )
          ).SuggestAChangePage,
      },
      {
        path: ':id',
        title: 'Negotiation',
        resolve: { page: pageLayout('documents/negotiation/negotiation') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/documents/negotiation/feature-negotiation'
            )
          ).NegotiationPage,
      },
    ],
  },
];
