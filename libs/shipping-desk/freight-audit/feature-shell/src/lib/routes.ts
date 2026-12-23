import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the freight audit of a page show.
 * Only for people with `shipping-desk.freight-audit.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('shipping-desk/freight-audit'),
      permissionGuard('shipping-desk.freight-audit.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Carrier invoices',
        resolve: {
          page: pageLayout('shipping-desk/freight-audit/carrier-invoices'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/freight-audit/feature-carrier-invoices'
            )
          ).CarrierInvoicesPage,
      },
      {
        path: 'carrier-invoice-check/:id',
        title: 'Carrier invoice check',
        resolve: {
          page: pageLayout('shipping-desk/freight-audit/carrier-invoice-check'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/freight-audit/feature-carrier-invoice-check'
            )
          ).CarrierInvoiceCheckPage,
      },
      {
        path: 'dispute-a-surcharge',
        title: 'Dispute a surcharge',
        resolve: {
          page: pageLayout('shipping-desk/freight-audit/dispute-a-surcharge'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/freight-audit/feature-dispute-a-surcharge'
            )
          ).DisputeASurchargePage,
      },
      {
        path: 'billing-accuracy',
        title: 'Billing accuracy',
        resolve: {
          page: pageLayout('shipping-desk/freight-audit/billing-accuracy'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/freight-audit/feature-billing-accuracy'
            )
          ).BillingAccuracyPage,
      },
      {
        path: 'set-audit-rules',
        title: 'Set audit rules',
        resolve: {
          page: pageLayout('shipping-desk/freight-audit/set-audit-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/freight-audit/feature-set-audit-rules'
            )
          ).SetAuditRulesPage,
      },
    ],
  },
];
