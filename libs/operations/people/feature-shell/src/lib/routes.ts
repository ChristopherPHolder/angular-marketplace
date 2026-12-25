import { pagesOf } from '@marketplace/core/kinds/feature';
import { PeopleStore } from '@marketplace/operations/people/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Everyone with an account. */
export const routes = pagesOf(
  {
    domain: 'operations/people',
    access: 'permission',
    isAlwaysOn: true,
    store: PeopleStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'people',
      title: 'People',
      intro: 'Everyone with an account.',
    },
    {
      page: 'detail',
      name: 'person',
      title: 'Person',
    },
  ],
);
