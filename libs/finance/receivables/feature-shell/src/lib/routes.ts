import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReceivablesStore } from '@marketplace/finance/receivables/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** Money others still owe. */
export const routes = pagesOf(
  {
    domain: 'finance/receivables',
    access: 'permission',
    store: ReceivablesStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'open-invoices',
      title: 'Open invoices',
      intro: 'Who owes what, and since when.',
      always: { status: 'open' },
    },
    {
      page: 'detail',
      name: 'open-invoice',
      title: 'Open invoice',
    },
  ],
);
