import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What belongs in the books.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('orders/invoices'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Invoices',
        resolve: { page: pageLayout('orders/invoices/invoices') },
        loadComponent: async () =>
          (await import('@marketplace/orders/invoices/feature-invoices'))
            .InvoicesPage,
      },
      {
        path: 'invoice/:id',
        title: 'Invoice',
        resolve: { page: pageLayout('orders/invoices/invoice') },
        loadComponent: async () =>
          (await import('@marketplace/orders/invoices/feature-invoice'))
            .InvoicePage,
      },
    ],
  },
];
