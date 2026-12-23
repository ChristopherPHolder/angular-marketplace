import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Helping people.
 * Only for people with `operations.support-desk.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.support-desk.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Case queue',
        resolve: { page: pageLayout('operations/support-desk/case-queue') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/support-desk/feature-case-queue'
            )
          ).CaseQueuePage,
      },
      {
        path: 'case/:id',
        title: 'Case',
        resolve: { page: pageLayout('operations/support-desk/case') },
        loadComponent: async () =>
          (await import('@marketplace/operations/support-desk/feature-case'))
            .CasePage,
      },
      {
        path: 'reply-templates',
        title: 'Reply templates',
        resolve: {
          page: pageLayout('operations/support-desk/reply-templates'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/support-desk/feature-reply-templates'
            )
          ).ReplyTemplatesPage,
      },
    ],
  },
];
