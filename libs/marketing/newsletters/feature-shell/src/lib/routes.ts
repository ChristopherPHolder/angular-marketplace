import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Letters to the people who asked for them.
 * Only for people with `marketing.newsletters.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/newsletters'),
      permissionGuard('marketing.newsletters.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Newsletters',
        resolve: { page: pageLayout('marketing/newsletters/newsletters') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/newsletters/feature-newsletters'
            )
          ).NewslettersPage,
      },
      {
        path: 'newsletter/:id',
        title: 'Newsletter',
        resolve: { page: pageLayout('marketing/newsletters/newsletter') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/newsletters/feature-newsletter'
            )
          ).NewsletterPage,
      },
      {
        path: 'write-a-newsletter',
        title: 'Write a newsletter',
        resolve: {
          page: pageLayout('marketing/newsletters/write-a-newsletter'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/newsletters/feature-write-a-newsletter'
            )
          ).WriteANewsletterPage,
      },
    ],
  },
];
