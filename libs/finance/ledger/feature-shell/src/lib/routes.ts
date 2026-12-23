import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Every entry in the books.
 * Only for people with `finance.ledger.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('finance/ledger'),
      permissionGuard('finance.ledger.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ledger',
        resolve: { page: pageLayout('finance/ledger/ledger') },
        loadComponent: async () =>
          (await import('@marketplace/finance/ledger/feature-ledger'))
            .LedgerPage,
      },
      {
        path: 'ledger-entry/:id',
        title: 'Ledger entry',
        resolve: { page: pageLayout('finance/ledger/ledger-entry') },
        loadComponent: async () =>
          (await import('@marketplace/finance/ledger/feature-ledger-entry'))
            .LedgerEntryPage,
      },
      {
        path: 'book-an-entry',
        title: 'Book an entry',
        resolve: { page: pageLayout('finance/ledger/book-an-entry') },
        loadComponent: async () =>
          (await import('@marketplace/finance/ledger/feature-book-an-entry'))
            .BookAnEntryPage,
      },
    ],
  },
];
