import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { EntitlementsStore } from '@marketplace/recurring/entitlements/data-access';
import { SUBSCRIPTION_VIEWS } from '@marketplace/entities/subscription/ui';

/** What subscribers may use. */
export const routes = pagesOf(
  {
    domain: 'recurring/entitlements',
    access: 'permission',
    store: EntitlementsStore,
    views: SUBSCRIPTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'entitlements',
      title: 'Entitlements',
      intro: 'Rights granted by subscriptions.',
    },
    {
      page: 'detail',
      name: 'entitlement',
      title: 'Entitlement',
      views: USER_VIEWS,
      one: 'user',
      all: 'users',
    },
    {
      page: 'ask',
      name: 'grant-an-entitlement',
      title: 'Grant an entitlement',
      intro: 'Give a person a right outside their plan.',
      submit: 'Grant access',
      done: 'Access is granted.',
      about: 'user',
      steps: [
        {
          name: 'Grant',
          schema: {
            fields: [
              {
                name: 'personsEMail',
                label: 'Person’s e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'mayTheyUse',
                label: 'What may they use?',
                type: 'text',
                required: true,
              },
              {
                name: 'seats',
                label: 'Seats',
                type: 'number',
                min: 1,
                max: 10000,
              },
              { name: 'until', label: 'Until', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'entitlement-usage',
      title: 'Entitlement usage',
      intro: 'Seats in use compared with seats bought.',
      views: USER_VIEWS,
      all: 'users',
      notes: [
        {
          heading: 'Unused seats',
          text: 'Offering to lower them earns trust.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'revoke-access',
      title: 'Revoke access',
      intro: 'Remove a right that should not be there.',
      submit: 'Revoke',
      done: 'Access is removed.',
      about: 'user',
      steps: [
        {
          name: 'Revoke',
          schema: {
            fields: [
              {
                name: 'personsEMail',
                label: 'Person’s e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'rightRemove',
                label: 'Right to remove',
                type: 'text',
                required: true,
              },
              { name: 'from', label: 'From', type: 'date' },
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
