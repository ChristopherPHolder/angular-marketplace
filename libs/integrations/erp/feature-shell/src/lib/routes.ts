import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Sending orders to the books.
 * Only for people with `integrations.erp.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('integrations/erp'),
      permissionGuard('integrations.erp.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ledger sync records',
        resolve: { page: pageLayout('integrations/erp/ledger-sync-records') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/erp/feature-ledger-sync-records'
            )
          ).LedgerSyncRecordsPage,
      },
      {
        path: 'ledger-sync-record/:id',
        title: 'Ledger sync record',
        resolve: { page: pageLayout('integrations/erp/ledger-sync-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/erp/feature-ledger-sync-record'
            )
          ).LedgerSyncRecordPage,
      },
      {
        path: 'configure-order-posting',
        title: 'Configure order posting',
        resolve: {
          page: pageLayout('integrations/erp/configure-order-posting'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/erp/feature-configure-order-posting'
            )
          ).ConfigureOrderPostingPage,
      },
      {
        path: 'posting-status',
        title: 'Posting status',
        resolve: { page: pageLayout('integrations/erp/posting-status') },
        loadComponent: async () =>
          (await import('@marketplace/integrations/erp/feature-posting-status'))
            .PostingStatusPage,
      },
      {
        path: 'map-accounts-for-posting',
        title: 'Map accounts for posting',
        resolve: {
          page: pageLayout('integrations/erp/map-accounts-for-posting'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/erp/feature-map-accounts-for-posting'
            )
          ).MapAccountsForPostingPage,
      },
    ],
  },
];
