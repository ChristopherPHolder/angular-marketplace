import { pagesOf } from '@marketplace/core/kinds/feature';
import { StatementsStore } from '@marketplace/earnings/statements/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** What the bookkeeper needs. */
export const routes = pagesOf(
  {
    domain: 'earnings/statements',
    access: 'permission',
    store: StatementsStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'statements',
      title: 'Statements',
      intro: 'One for each month.',
    },
    {
      page: 'detail',
      name: 'statement',
      title: 'Statement',
    },
  ],
);
