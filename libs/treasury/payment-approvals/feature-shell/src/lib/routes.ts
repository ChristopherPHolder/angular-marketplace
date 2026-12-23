import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * A second look before money leaves.
 * Only for people with `treasury.payment-approvals.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('treasury/payment-approvals'),
      permissionGuard('treasury.payment-approvals.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Payments to release',
        resolve: {
          page: pageLayout('treasury/payment-approvals/payments-to-release'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/payment-approvals/feature-payments-to-release'
            )
          ).PaymentsToReleasePage,
      },
      {
        path: 'payment-release/:id',
        title: 'Payment release',
        resolve: {
          page: pageLayout('treasury/payment-approvals/payment-release'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/payment-approvals/feature-payment-release'
            )
          ).PaymentReleasePage,
      },
      {
        path: 'create-a-payment-batch',
        title: 'Create a payment batch',
        resolve: {
          page: pageLayout('treasury/payment-approvals/create-a-payment-batch'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/payment-approvals/feature-create-a-payment-batch'
            )
          ).CreateAPaymentBatchPage,
      },
      {
        path: 'release-overview',
        title: 'Release overview',
        resolve: {
          page: pageLayout('treasury/payment-approvals/release-overview'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/payment-approvals/feature-release-overview'
            )
          ).ReleaseOverviewPage,
      },
      {
        path: 'reject-a-payment',
        title: 'Reject a payment',
        resolve: {
          page: pageLayout('treasury/payment-approvals/reject-a-payment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/payment-approvals/feature-reject-a-payment'
            )
          ).RejectAPaymentPage,
      },
    ],
  },
];
