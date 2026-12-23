import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the vendor returns of a page show.
 * Only for people with `returns-center.vendor-returns.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('returns-center/vendor-returns'),
      permissionGuard('returns-center.vendor-returns.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Vendor returns',
        resolve: {
          page: pageLayout('returns-center/vendor-returns/vendor-returns'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/vendor-returns/feature-vendor-returns'
            )
          ).VendorReturnsPage,
      },
      {
        path: 'vendor-return/:id',
        title: 'Vendor return',
        resolve: {
          page: pageLayout('returns-center/vendor-returns/vendor-return'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/vendor-returns/feature-vendor-return'
            )
          ).VendorReturnPage,
      },
      {
        path: 'request-a-vendor-return',
        title: 'Request a vendor return',
        resolve: {
          page: pageLayout(
            'returns-center/vendor-returns/request-a-vendor-return',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/vendor-returns/feature-request-a-vendor-return'
            )
          ).RequestAVendorReturnPage,
      },
      {
        path: 'vendor-credits',
        title: 'Vendor credits',
        resolve: {
          page: pageLayout('returns-center/vendor-returns/vendor-credits'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/vendor-returns/feature-vendor-credits'
            )
          ).VendorCreditsPage,
      },
      {
        path: 'record-a-credit-note',
        title: 'Record a credit note',
        resolve: {
          page: pageLayout(
            'returns-center/vendor-returns/record-a-credit-note',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/vendor-returns/feature-record-a-credit-note'
            )
          ).RecordACreditNotePage,
      },
    ],
  },
];
