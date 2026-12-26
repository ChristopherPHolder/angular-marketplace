import { pagesOf } from '@marketplace/core/kinds/feature';
import { GroupsStore } from '@marketplace/community/groups/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** People who share something. */
export const routes = pagesOf(
  { domain: 'community/groups', store: GroupsStore, views: USER_VIEWS },
  [
    {
      page: 'own-list',
      name: 'groups',
      title: 'Groups',
      intro: 'Find the people who care about the same things.',
      columns: [
        { name: 'group', label: 'Group', type: 'text' },
        { name: 'about', label: 'About', type: 'text' },
        { name: 'people', label: 'People', type: 'number' },
        { name: 'place', label: 'Place', type: 'text' },
      ],
    },
    {
      page: 'detail',
      name: 'group',
      title: 'Group',
    },
  ],
);
