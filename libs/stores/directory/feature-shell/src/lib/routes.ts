import { pagesOf } from '@marketplace/core/kinds/feature';
import { DirectoryStore } from '@marketplace/stores/directory/data-access';
import { STORE_VIEWS } from '@marketplace/entities/store/ui';

/** Your stores. */
export const routes = pagesOf(
  {
    domain: 'stores/directory',
    access: 'permission',
    store: DirectoryStore,
    views: STORE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'stores',
      title: 'Stores',
      intro: 'Every store, where it is and whether it is open.',
    },
    {
      page: 'detail',
      name: 'store',
      title: 'Store',
    },
    {
      page: 'change',
      name: 'edit-a-store',
      title: 'Edit a store',
      intro: 'Keep the opening hours and the phone number current.',
      submit: 'Save the store',
      done: 'Saved. Visitors see it right away.',
    },
  ],
);
