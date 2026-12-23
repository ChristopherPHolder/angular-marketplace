import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Buyers and sellers talking.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('communication/messages'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Conversations',
        resolve: { page: pageLayout('communication/messages/conversations') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/communication/messages/feature-conversations'
            )
          ).ConversationsPage,
      },
      {
        path: 'conversation/:id',
        title: 'Conversation',
        resolve: { page: pageLayout('communication/messages/conversation') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/communication/messages/feature-conversation'
            )
          ).ConversationPage,
      },
      {
        path: 'blocked-people',
        title: 'Blocked people',
        resolve: { page: pageLayout('communication/messages/blocked-people') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/communication/messages/feature-blocked-people'
            )
          ).BlockedPeoplePage,
      },
    ],
  },
];
