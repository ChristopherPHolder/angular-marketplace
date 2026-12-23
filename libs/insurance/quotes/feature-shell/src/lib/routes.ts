import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the quotes of a page show.
 * Only for people with `insurance.quotes.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insurance/quotes'),
      permissionGuard('insurance.quotes.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cover quotes',
        resolve: { page: pageLayout('insurance/quotes/cover-quotes') },
        loadComponent: async () =>
          (await import('@marketplace/insurance/quotes/feature-cover-quotes'))
            .CoverQuotesPage,
      },
      {
        path: 'cover-quote/:id',
        title: 'Cover quote',
        resolve: { page: pageLayout('insurance/quotes/cover-quote') },
        loadComponent: async () =>
          (await import('@marketplace/insurance/quotes/feature-cover-quote'))
            .CoverQuotePage,
      },
      {
        path: 'quote-a-cover',
        title: 'Quote a cover',
        resolve: { page: pageLayout('insurance/quotes/quote-a-cover') },
        loadComponent: async () =>
          (await import('@marketplace/insurance/quotes/feature-quote-a-cover'))
            .QuoteACoverPage,
      },
      {
        path: 'quote-conversion',
        title: 'Quote conversion',
        resolve: { page: pageLayout('insurance/quotes/quote-conversion') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/quotes/feature-quote-conversion'
            )
          ).QuoteConversionPage,
      },
      {
        path: 'adjust-a-premium',
        title: 'Adjust a premium',
        resolve: { page: pageLayout('insurance/quotes/adjust-a-premium') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/quotes/feature-adjust-a-premium'
            )
          ).AdjustAPremiumPage,
      },
    ],
  },
];
