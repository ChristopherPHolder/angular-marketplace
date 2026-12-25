import { toOptions } from '@marketplace/core/forms/util';
import { CONVERSATION_VIEWS } from '@marketplace/entities/conversation/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AccountContactsStore } from '@marketplace/organization/account-contacts/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** The people on both sides of the relationship. */
export const routes = pagesOf(
  {
    domain: 'organization/account-contacts',
    access: 'signed-in',
    store: AccountContactsStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'account-contacts',
      title: 'Account contacts',
      intro: 'Who to call for orders, bills and problems.',
    },
    {
      page: 'detail',
      name: 'account-contact',
      title: 'Account contact',
    },
    {
      page: 'ask',
      name: 'add-a-contact',
      title: 'Add a contact',
      intro: 'Tell us whom to reach for what.',
      submit: 'Add them',
      done: 'The contact is added.',
      about: 'user',
      steps: [
        {
          name: 'Contact',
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
              {
                name: 'responsible',
                label: 'Responsible for',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Orders',
                  'Invoices',
                  'Deliveries',
                  'Contracts',
                  'Escalations',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'relationship-overview',
      title: 'Relationship overview',
      intro: 'Recent conversations and open points with your account team.',
      views: CONVERSATION_VIEWS,
      all: 'conversations',
      notes: [
        {
          heading: 'One thread',
          text: 'Keeping one topic per conversation makes it easy to find again.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'message-an-account-team',
      title: 'Message an account team',
      intro: 'Ask the people who know your account.',
      submit: 'Send the message',
      done: 'Sent. The team answers within a working day.',
      about: 'user',
      steps: [
        {
          name: 'Message',
          schema: {
            fields: [
              {
                name: 'subject',
                label: 'Subject',
                type: 'text',
                required: true,
              },
              {
                name: 'urgency',
                label: 'Urgency',
                type: 'choice',
                options: toOptions(['Normal', 'Soon', 'Today']),
              },
              {
                name: 'message',
                label: 'Your message',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
