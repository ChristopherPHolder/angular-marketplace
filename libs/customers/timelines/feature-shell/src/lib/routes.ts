import { pagesOf } from '@marketplace/core/kinds/feature';
import { TimelinesStore } from '@marketplace/customers/timelines/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Every contact with a customer. */
export const routes = pagesOf(
  {
    domain: 'customers/timelines',
    access: 'permission',
    store: TimelinesStore,
    views: USER_VIEWS,
    actions: [
      {
        name: 'message.start',
        label: 'Write a message',
        icon: 'message',
        isMain: true,
      },
    ],
  },
  [
    {
      page: 'list',
      name: 'customers',
      title: 'Customers',
      intro: 'Everyone who bought or asked, and when they were last here.',
      always: { role: 'member' },
    },
    {
      page: 'detail',
      name: 'customer-timeline',
      title: 'Customer timeline',
    },
  ],
);
