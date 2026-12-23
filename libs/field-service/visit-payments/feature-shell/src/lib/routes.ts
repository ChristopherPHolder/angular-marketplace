import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Getting paid for visits.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('field-service/visit-payments'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Visit invoices',
        resolve: {
          page: pageLayout('field-service/visit-payments/visit-invoices'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/visit-payments/feature-visit-invoices'
            )
          ).VisitInvoicesPage,
      },
      {
        path: 'visit-invoice/:id',
        title: 'Visit invoice',
        resolve: {
          page: pageLayout('field-service/visit-payments/visit-invoice'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/visit-payments/feature-visit-invoice'
            )
          ).VisitInvoicePage,
      },
      {
        path: 'take-payment-on-site',
        title: 'Take payment on site',
        resolve: {
          page: pageLayout('field-service/visit-payments/take-payment-on-site'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/visit-payments/feature-take-payment-on-site'
            )
          ).TakePaymentOnSitePage,
      },
      {
        path: 'collection-rate',
        title: 'Collection rate',
        resolve: {
          page: pageLayout('field-service/visit-payments/collection-rate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/visit-payments/feature-collection-rate'
            )
          ).CollectionRatePage,
      },
      {
        path: 'apply-a-call-out-fee',
        title: 'Apply a call-out fee',
        resolve: {
          page: pageLayout('field-service/visit-payments/apply-a-call-out-fee'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/visit-payments/feature-apply-a-call-out-fee'
            )
          ).ApplyACallOutFeePage,
      },
    ],
  },
];
