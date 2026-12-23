import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Answers written once and used often.
 * Only for people with `helpdesk.macros.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('helpdesk/macros'),
      permissionGuard('helpdesk.macros.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Saved replies',
        resolve: { page: pageLayout('helpdesk/macros/saved-replies') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/macros/feature-saved-replies'))
            .SavedRepliesPage,
      },
      {
        path: 'saved-reply/:id',
        title: 'Saved reply',
        resolve: { page: pageLayout('helpdesk/macros/saved-reply') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/macros/feature-saved-reply'))
            .SavedReplyPage,
      },
      {
        path: 'write-a-saved-reply',
        title: 'Write a saved reply',
        resolve: { page: pageLayout('helpdesk/macros/write-a-saved-reply') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/macros/feature-write-a-saved-reply'
            )
          ).WriteASavedReplyPage,
      },
      {
        path: 'reply-usage',
        title: 'Reply usage',
        resolve: { page: pageLayout('helpdesk/macros/reply-usage') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/macros/feature-reply-usage'))
            .ReplyUsagePage,
      },
      {
        path: 'organise-reply-folders',
        title: 'Organise reply folders',
        resolve: { page: pageLayout('helpdesk/macros/organise-reply-folders') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/macros/feature-organise-reply-folders'
            )
          ).OrganiseReplyFoldersPage,
      },
    ],
  },
];
