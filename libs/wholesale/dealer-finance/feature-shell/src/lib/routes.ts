import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What dealers owe, and how much more they may.
 * Only for people with `wholesale.dealer-finance.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('wholesale/dealer-finance'),
      permissionGuard('wholesale.dealer-finance.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Dealer accounts',
        resolve: {
          page: pageLayout('wholesale/dealer-finance/dealer-accounts'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/dealer-finance/feature-dealer-accounts'
            )
          ).DealerAccountsPage,
      },
      {
        path: 'dealer-statement/:id',
        title: 'Dealer statement',
        resolve: {
          page: pageLayout('wholesale/dealer-finance/dealer-statement'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/dealer-finance/feature-dealer-statement'
            )
          ).DealerStatementPage,
      },
      {
        path: 'request-a-credit-extension',
        title: 'Request a credit extension',
        resolve: {
          page: pageLayout(
            'wholesale/dealer-finance/request-a-credit-extension',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/dealer-finance/feature-request-a-credit-extension'
            )
          ).RequestACreditExtensionPage,
      },
      {
        path: 'receivable-ageing',
        title: 'Receivable ageing',
        resolve: {
          page: pageLayout('wholesale/dealer-finance/receivable-ageing'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/dealer-finance/feature-receivable-ageing'
            )
          ).ReceivableAgeingPage,
      },
      {
        path: 'record-a-dealer-payment',
        title: 'Record a dealer payment',
        resolve: {
          page: pageLayout('wholesale/dealer-finance/record-a-dealer-payment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/dealer-finance/feature-record-a-dealer-payment'
            )
          ).RecordADealerPaymentPage,
      },
    ],
  },
];
