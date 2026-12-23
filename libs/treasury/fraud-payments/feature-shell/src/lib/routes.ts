import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Payments that look wrong.
 * Only for people with `treasury.fraud-payments.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('treasury/fraud-payments'),
      permissionGuard('treasury.fraud-payments.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Flagged payments',
        resolve: {
          page: pageLayout('treasury/fraud-payments/flagged-payments'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/fraud-payments/feature-flagged-payments'
            )
          ).FlaggedPaymentsPage,
      },
      {
        path: 'flagged-payment/:id',
        title: 'Flagged payment',
        resolve: {
          page: pageLayout('treasury/fraud-payments/flagged-payment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/fraud-payments/feature-flagged-payment'
            )
          ).FlaggedPaymentPage,
      },
      {
        path: 'review-a-payment',
        title: 'Review a payment',
        resolve: {
          page: pageLayout('treasury/fraud-payments/review-a-payment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/fraud-payments/feature-review-a-payment'
            )
          ).ReviewAPaymentPage,
      },
      {
        path: 'fraud-losses',
        title: 'Fraud losses',
        resolve: { page: pageLayout('treasury/fraud-payments/fraud-losses') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/fraud-payments/feature-fraud-losses'
            )
          ).FraudLossesPage,
      },
      {
        path: 'write-a-payment-rule',
        title: 'Write a payment rule',
        resolve: {
          page: pageLayout('treasury/fraud-payments/write-a-payment-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/fraud-payments/feature-write-a-payment-rule'
            )
          ).WriteAPaymentRulePage,
      },
    ],
  },
];
