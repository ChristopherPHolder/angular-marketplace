import { pagesOf } from '@marketplace/core/kinds/feature';
import { MembersStore } from '@marketplace/community/members/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** The people of a market. */
export const routes = pagesOf(
  { domain: 'community/members', store: MembersStore, views: USER_VIEWS },
  [
    {
      page: 'detail',
      name: 'member',
      title: 'Member',
    },
    {
      page: 'list',
      name: 'member-directory',
      title: 'Member directory',
      intro: 'Everyone who said hello.',
      always: { status: 'active' },
      asCards: true,
    },
  ],
);
