import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CustomersStore } from '@marketplace/insights/customers/data-access';

/** Who buys. */
export const routes = pagesOf(
  { domain: 'insights/customers', access: 'permission', store: CustomersStore },
  [
    {
      page: 'list',
      name: 'customers',
      title: 'Customers',
      intro: 'Who bought from you.',
      views: USER_VIEWS,
      all: 'users',
      always: { role: 'member' },
    },
    {
      page: 'list',
      name: 'repeat-buyers',
      title: 'Repeat buyers',
      intro: 'They came back. Say thank you.',
      views: USER_VIEWS,
      all: 'users',
      always: { role: 'member' },
    },
  ],
);
