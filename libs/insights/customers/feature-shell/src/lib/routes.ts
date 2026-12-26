import { pagesOf } from '@marketplace/core/kinds/feature';
import { CustomersStore } from '@marketplace/insights/customers/data-access';

/** Who buys. */
export const routes = pagesOf(
  { domain: 'insights/customers', access: 'permission', store: CustomersStore },
  [
    {
      page: 'own',
      name: 'customers',
      title: 'Customers',
      load: async () =>
        (await import('@marketplace/insights/customers/feature-customers'))
          .CustomersPage,
    },
  ],
);
