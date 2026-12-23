import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * When and how your company pays.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('organization/payment-terms'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Payment terms',
        resolve: {
          page: pageLayout('organization/payment-terms/payment-terms'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/payment-terms/feature-payment-terms'
            )
          ).PaymentTermsPage,
      },
      {
        path: 'payment-term/:id',
        title: 'Payment term',
        resolve: {
          page: pageLayout('organization/payment-terms/payment-term'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/payment-terms/feature-payment-term'
            )
          ).PaymentTermPage,
      },
      {
        path: 'request-payment-terms',
        title: 'Request payment terms',
        resolve: {
          page: pageLayout('organization/payment-terms/request-payment-terms'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/payment-terms/feature-request-payment-terms'
            )
          ).RequestPaymentTermsPage,
      },
      {
        path: 'credit-overview',
        title: 'Credit overview',
        resolve: {
          page: pageLayout('organization/payment-terms/credit-overview'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/payment-terms/feature-credit-overview'
            )
          ).CreditOverviewPage,
      },
      {
        path: 'submit-credit-documents',
        title: 'Submit credit documents',
        resolve: {
          page: pageLayout(
            'organization/payment-terms/submit-credit-documents',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/payment-terms/feature-submit-credit-documents'
            )
          ).SubmitCreditDocumentsPage,
      },
    ],
  },
];
