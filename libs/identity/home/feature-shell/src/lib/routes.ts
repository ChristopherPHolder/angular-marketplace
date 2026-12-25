import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/identity/home/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** The accounts and their state. */
export const routes = pagesOf(
  {
    domain: 'identity/home',
    access: 'permission',
    store: HomeStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'accounts',
      title: 'Accounts',
      intro: 'Everybody who can sign in.',
    },
    {
      page: 'detail',
      name: 'account-detail',
      title: 'Account detail',
    },
    {
      page: 'create',
      name: 'provision-an-account',
      title: 'Provision an account',
      intro: 'For colleagues and partners who don’t sign up themselves.',
      submit: 'Create the account',
      done: 'The account exists and an invitation is on its way.',
    },
    {
      page: 'overview',
      name: 'identity-overview',
      title: 'Identity overview',
      intro: 'Sign-ins, lockouts and accounts nobody uses.',
    },
    {
      page: 'ask',
      name: 'deactivate-in-bulk',
      title: 'Deactivate in bulk',
      intro: 'Close many accounts when a team or contract ends.',
      submit: 'Deactivate',
      done: 'The accounts are closed and their sessions ended.',
      about: 'user',
      steps: [
        {
          name: 'Accounts',
          schema: {
            fields: [
              {
                name: 'eMailAddresses',
                label: 'E-mail addresses',
                type: 'long-text',
                required: true,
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
                type: 'choice',
                required: true,
                options: toOptions([
                  'Left the company',
                  'Contract ended',
                  'Never used',
                  'Security',
                ]),
              },
              {
                name: 'keepTheirData',
                label: 'Keep their data for how many days',
                type: 'number',
                min: 0,
                max: 365,
              },
            ],
          },
        },
      ],
    },
  ],
);
