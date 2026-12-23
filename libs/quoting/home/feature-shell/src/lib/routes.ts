import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Offers to customers from draft to closed.
 * Only for people with `quoting.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quoting/home'),
      permissionGuard('quoting.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Quote pipeline',
        resolve: { page: pageLayout('quoting/home/quote-pipeline') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/home/feature-quote-pipeline'))
            .QuotePipelinePage,
      },
      {
        path: 'quote-file/:id',
        title: 'Quote file',
        resolve: { page: pageLayout('quoting/home/quote-file') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/home/feature-quote-file'))
            .QuoteFilePage,
      },
      {
        path: 'start-a-quote',
        title: 'Start a quote',
        resolve: { page: pageLayout('quoting/home/start-a-quote') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/home/feature-start-a-quote'))
            .StartAQuotePage,
      },
      {
        path: 'quoting-overview',
        title: 'Quoting overview',
        resolve: { page: pageLayout('quoting/home/quoting-overview') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/home/feature-quoting-overview'))
            .QuotingOverviewPage,
      },
      {
        path: 'duplicate-a-quote',
        title: 'Duplicate a quote',
        resolve: { page: pageLayout('quoting/home/duplicate-a-quote') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/home/feature-duplicate-a-quote'))
            .DuplicateAQuotePage,
      },
    ],
  },
];
