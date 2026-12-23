import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Prices given at the customer's door.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('field-service/quotes-on-site'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'On-site quotes',
        resolve: {
          page: pageLayout('field-service/quotes-on-site/on-site-quotes'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/quotes-on-site/feature-on-site-quotes'
            )
          ).OnSiteQuotesPage,
      },
      {
        path: 'on-site-quote/:id',
        title: 'On-site quote',
        resolve: {
          page: pageLayout('field-service/quotes-on-site/on-site-quote'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/quotes-on-site/feature-on-site-quote'
            )
          ).OnSiteQuotePage,
      },
      {
        path: 'quote-on-site',
        title: 'Quote on site',
        resolve: {
          page: pageLayout('field-service/quotes-on-site/quote-on-site'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/quotes-on-site/feature-quote-on-site'
            )
          ).QuoteOnSitePage,
      },
      {
        path: 'upsell-value',
        title: 'Upsell value',
        resolve: {
          page: pageLayout('field-service/quotes-on-site/upsell-value'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/quotes-on-site/feature-upsell-value'
            )
          ).UpsellValuePage,
      },
      {
        path: 'collect-a-signature',
        title: 'Collect a signature',
        resolve: {
          page: pageLayout('field-service/quotes-on-site/collect-a-signature'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/quotes-on-site/feature-collect-a-signature'
            )
          ).CollectASignaturePage,
      },
    ],
  },
];
