import { pagesOf } from '@marketplace/core/kinds/feature';

/** What belongs in the books. */
export const routes = pagesOf(
  { domain: 'orders/invoices', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'invoices',
      title: 'Invoices',
      load: async () =>
        (await import('@marketplace/orders/invoices/feature-invoices'))
          .InvoicesPage,
    },
    {
      page: 'own',
      name: 'invoice',
      title: 'Invoice',
      needsId: true,
      load: async () =>
        (await import('@marketplace/orders/invoices/feature-invoice'))
          .InvoicePage,
    },
  ],
);
