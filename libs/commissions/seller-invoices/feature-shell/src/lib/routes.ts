import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What we bill sellers each cycle.
 * Only for people with `commissions.seller-invoices.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('commissions/seller-invoices'),
      permissionGuard('commissions.seller-invoices.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller invoices',
        resolve: {
          page: pageLayout('commissions/seller-invoices/seller-invoices'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/seller-invoices/feature-seller-invoices'
            )
          ).SellerInvoicesPage,
      },
      {
        path: 'seller-invoice/:id',
        title: 'Seller invoice',
        resolve: {
          page: pageLayout('commissions/seller-invoices/seller-invoice'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/seller-invoices/feature-seller-invoice'
            )
          ).SellerInvoicePage,
      },
      {
        path: 'issue-a-manual-invoice',
        title: 'Issue a manual invoice',
        resolve: {
          page: pageLayout(
            'commissions/seller-invoices/issue-a-manual-invoice',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/seller-invoices/feature-issue-a-manual-invoice'
            )
          ).IssueAManualInvoicePage,
      },
      {
        path: 'invoicing-cycle',
        title: 'Invoicing cycle',
        resolve: {
          page: pageLayout('commissions/seller-invoices/invoicing-cycle'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/seller-invoices/feature-invoicing-cycle'
            )
          ).InvoicingCyclePage,
      },
      {
        path: 'credit-a-seller',
        title: 'Credit a seller',
        resolve: {
          page: pageLayout('commissions/seller-invoices/credit-a-seller'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/seller-invoices/feature-credit-a-seller'
            )
          ).CreditASellerPage,
      },
    ],
  },
];
