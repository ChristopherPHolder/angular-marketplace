import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HostsStore } from '@marketplace/live/hosts/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** The people who present. */
export const routes = pagesOf(
  { domain: 'live/hosts', store: HostsStore, views: USER_VIEWS },
  [
    {
      page: 'list',
      name: 'hosts',
      title: 'Hosts',
      intro: 'Who presents shows, and what they sell.',
      always: { role: 'seller' },
      asCards: true,
    },
    {
      page: 'detail',
      name: 'host',
      title: 'Host',
    },
    {
      page: 'ask',
      name: 'become-a-host',
      title: 'Become a host',
      intro: 'Tell us what you would sell, and how you talk about it.',
      submit: 'Apply',
      done: 'We have your application. We answer within a week.',
      about: 'user',
      steps: [
        {
          name: 'You',
          schema: {
            fields: [
              {
                name: 'fullName',
                label: 'Full name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'eMail',
                label: 'E-mail',
                type: 'email',
                required: true,
                autocomplete: 'email',
              },
              {
                name: 'phone',
                label: 'Phone',
                type: 'phone',
                autocomplete: 'tel',
              },
            ],
          },
        },
        {
          name: 'Your show',
          schema: {
            fields: [
              {
                name: 'wouldSell',
                label: 'What would you sell?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'oftenCouldGo',
                label: 'How often could you go live?',
                type: 'choice',
                required: true,
                options: toOptions(['Weekly', 'Monthly', 'Now and then']),
              },
              {
                name: 'videoTalking',
                label: 'A video of you talking',
                type: 'link',
              },
            ],
          },
        },
      ],
    },
  ],
);
