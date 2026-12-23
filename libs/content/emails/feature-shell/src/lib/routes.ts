import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The messages the market sends by email.
 * Only for people with `content.emails.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/emails'),
      permissionGuard('content.emails.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Email templates',
        resolve: { page: pageLayout('content/emails/email-templates') },
        loadComponent: async () =>
          (await import('@marketplace/content/emails/feature-email-templates'))
            .EmailTemplatesPage,
      },
      {
        path: 'email-editor/:id',
        title: 'Email editor',
        resolve: { page: pageLayout('content/emails/email-editor') },
        loadComponent: async () =>
          (await import('@marketplace/content/emails/feature-email-editor'))
            .EmailEditorPage,
      },
      {
        path: 'test-an-email',
        title: 'Test an email',
        resolve: { page: pageLayout('content/emails/test-an-email') },
        loadComponent: async () =>
          (await import('@marketplace/content/emails/feature-test-an-email'))
            .TestAnEmailPage,
      },
    ],
  },
];
