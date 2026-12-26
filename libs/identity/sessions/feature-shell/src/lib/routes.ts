import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SessionsStore } from '@marketplace/identity/sessions/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Who is signed in right now. */
export const routes = pagesOf(
  {
    domain: 'identity/sessions',
    access: 'permission',
    store: SessionsStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'active-sessions',
      title: 'Active sessions',
      intro: 'Accounts with a session open.',
    },
    {
      page: 'detail',
      name: 'session-detail',
      title: 'Session detail',
    },
    {
      page: 'settings',
      name: 'set-session-rules',
      title: 'Set session rules',
      intro: 'Balance comfort against a forgotten laptop.',
      submit: 'Save the rules',
      done: 'New sessions follow these rules.',
      steps: [
        {
          name: 'Length',
          schema: {
            fields: [
              {
                name: 'signOutAfter',
                label: 'Sign out after minutes idle',
                type: 'number',
                min: 5,
                max: 1440,
              },
              {
                name: 'longestSessionHours',
                label: 'Longest session in hours',
                type: 'number',
                min: 1,
                max: 720,
              },
            ],
          },
        },
        {
          name: 'Limits',
          schema: {
            fields: [
              {
                name: 'devicesOnce',
                label: 'Devices at once',
                type: 'number',
                min: 1,
                max: 20,
              },
              {
                name: 'askAgainPayments',
                label: 'Ask again for payments',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'session-map',
      title: 'Session map',
      intro: 'Where people sign in from.',
    },
    {
      page: 'ask',
      name: 'end-sessions-in-bulk',
      title: 'End sessions in bulk',
      intro: 'After a leak, make everybody prove who they are.',
      submit: 'End them',
      done: 'The sessions are over. People sign in again.',
      about: 'user',
      steps: [
        {
          name: 'Whose',
          schema: {
            fields: [
              {
                name: 'who',
                label: 'Who',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Everyone',
                  'Staff',
                  'Sellers',
                  'Listed accounts',
                ]),
              },
              {
                name: 'accountsIfListed',
                label: 'Accounts if listed',
                type: 'long-text',
              },
            ],
          },
        },
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'reason',
                label: 'Reason',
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
