import { pagesOf } from '@marketplace/core/kinds/feature';
import { BillingStore } from '@marketplace/platform/billing/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** What clients owe. */
export const routes = pagesOf(
  {
    domain: 'platform/billing',
    access: 'permission',
    isAlwaysOn: true,
    store: BillingStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'client-bills',
      title: 'Client bills',
      intro: 'Every bill, with the ones that are late on top.',
    },
    {
      page: 'detail',
      name: 'client-bill',
      title: 'Client bill',
    },
  ],
);
