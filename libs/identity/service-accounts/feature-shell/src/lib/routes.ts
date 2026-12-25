import { pagesOf } from '@marketplace/core/kinds/feature';
import { ServiceAccountsStore } from '@marketplace/identity/service-accounts/data-access';
import { API_KEY_VIEWS } from '@marketplace/entities/api-key/ui';

/** Accounts for machines. */
export const routes = pagesOf(
  {
    domain: 'identity/service-accounts',
    access: 'permission',
    store: ServiceAccountsStore,
    views: API_KEY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'service-accounts',
      title: 'Service accounts',
      intro: 'Keys used by programs.',
    },
    {
      page: 'detail',
      name: 'service-account',
      title: 'Service account',
    },
    {
      page: 'create',
      name: 'create-a-service-account',
      title: 'Create a service account',
      intro: 'A program gets its own key, with a human owner.',
      submit: 'Create it',
      done: 'The key is made. Store its secret now.',
    },
    {
      page: 'overview',
      name: 'machine-access',
      title: 'Machine access',
      intro: 'What machines may do and how much they use it.',
    },
    {
      page: 'ask',
      name: 'rotate-a-secret',
      title: 'Rotate a secret',
      intro: 'Change secrets on a schedule, not after a leak.',
      submit: 'Rotate it',
      done: 'The new secret is active. The old one still works for a while.',
      about: 'user',
      steps: [
        {
          name: 'Key',
          schema: {
            fields: [
              {
                name: 'keyName',
                label: 'Key name',
                type: 'text',
                required: true,
              },
              {
                name: 'oldSecretValid',
                label: 'Old secret valid for how many hours',
                type: 'number',
                required: true,
                min: 0,
                max: 168,
              },
            ],
          },
        },
        {
          name: 'Hand-over',
          schema: {
            fields: [
              {
                name: 'whoGetsNew',
                label: 'Who gets the new secret',
                type: 'email',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
