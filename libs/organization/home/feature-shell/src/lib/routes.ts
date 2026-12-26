import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/organization/home/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** The company itself and the accounts under it. */
export const routes = pagesOf(
  {
    domain: 'organization/home',
    access: 'signed-in',
    store: HomeStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'company-accounts',
      title: 'Company accounts',
      intro: 'All accounts in your group.',
    },
    {
      page: 'detail',
      name: 'company-account',
      title: 'Company account',
    },
    {
      page: 'create',
      name: 'register-a-subsidiary',
      title: 'Register a subsidiary',
      intro: 'Give a daughter company its own account.',
      submit: 'Register it',
      done: 'Registered. Add its members next.',
    },
    {
      page: 'overview',
      name: 'organization-overview',
      title: 'Organization overview',
      intro: 'How complete and busy your organization is.',
      notes: [
        {
          heading: 'Set up once',
          text: 'Add units and approvers before inviting everybody.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'merge-two-accounts',
      title: 'Merge two accounts',
      intro: 'Join duplicates so history stays together.',
      submit: 'Ask to merge',
      done: 'We check both accounts before merging them.',
      about: 'user',
      steps: [
        {
          name: 'Merge',
          schema: {
            fields: [
              {
                name: 'accountKeep',
                label: 'Account to keep',
                type: 'text',
                required: true,
              },
              {
                name: 'accountClose',
                label: 'Account to close',
                type: 'text',
                required: true,
              },
              { name: 'why', label: 'Why?', type: 'long-text', required: true },
              {
                name: 'iUnderstandCannot',
                label: 'I understand it cannot be undone',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
