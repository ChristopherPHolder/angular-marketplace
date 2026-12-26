import { pagesOf } from '@marketplace/core/kinds/feature';
import { TaxReturnsStore } from '@marketplace/finance/tax-returns/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** What goes to the tax office. */
export const routes = pagesOf(
  {
    domain: 'finance/tax-returns',
    access: 'permission',
    store: TaxReturnsStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'tax-returns',
      title: 'Tax returns',
      intro: 'Every return, and which one is due next.',
      always: { kind: 'report' },
    },
    {
      page: 'detail',
      name: 'tax-return',
      title: 'Tax return',
    },
  ],
);
