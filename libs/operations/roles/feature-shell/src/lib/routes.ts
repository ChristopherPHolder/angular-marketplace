import { pagesOf } from '@marketplace/core/kinds/feature';
import { RolesStore } from '@marketplace/operations/roles/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Who on the team may do what. */
export const routes = pagesOf(
  {
    domain: 'operations/roles',
    access: 'permission',
    isAlwaysOn: true,
    store: RolesStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'own-list',
      name: 'roles',
      title: 'Roles',
      intro: 'What each role may do. Give as little as needed.',
      columns: [
        { name: 'role', label: 'Role', type: 'text' },
        { name: 'people', label: 'People', type: 'number' },
        { name: 'maySee', label: 'May see', type: 'text' },
        { name: 'mayChange', label: 'May change', type: 'text' },
      ],
    },
    {
      page: 'detail',
      name: 'role',
      title: 'Role',
    },
  ],
);
