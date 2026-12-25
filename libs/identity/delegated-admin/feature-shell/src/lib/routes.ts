import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DelegatedAdminStore } from '@marketplace/identity/delegated-admin/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** Companies that manage their own people. */
export const routes = pagesOf(
  {
    domain: 'identity/delegated-admin',
    access: 'permission',
    store: DelegatedAdminStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'delegated-administrators',
      title: 'Delegated administrators',
      intro: 'Companies and who administers each.',
    },
    {
      page: 'detail',
      name: 'delegated-administrator',
      title: 'Delegated administrator',
    },
    {
      page: 'ask',
      name: 'appoint-an-administrator',
      title: 'Appoint an administrator',
      intro: 'Hand the daily account work to the customer.',
      submit: 'Appoint them',
      done: 'They can now manage their company’s accounts.',
      steps: [
        {
          name: 'Who',
          schema: {
            fields: [
              {
                name: 'company',
                label: 'Company',
                type: 'text',
                required: true,
              },
              {
                name: 'administratorEMail',
                label: 'Administrator e-mail',
                type: 'email',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Rights',
          schema: {
            fields: [
              {
                name: 'may',
                label: 'May',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Invite people',
                  'Remove people',
                  'Assign roles',
                  'See activity',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'delegation-coverage',
      title: 'Delegation coverage',
      intro: 'Companies with and without an administrator.',
    },
    {
      page: 'ask',
      name: 'limit-an-administrator',
      title: 'Limit an administrator',
      intro: 'Narrow what an administrator may do.',
      submit: 'Apply the limits',
      done: 'The limits apply right away.',
      steps: [
        {
          name: 'Limit',
          schema: {
            fields: [
              {
                name: 'administratorEMail',
                label: 'Administrator e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'highestNumberAccounts',
                label: 'Highest number of accounts',
                type: 'number',
                min: 1,
                max: 10000,
              },
            ],
          },
        },
        {
          name: 'Reason',
          schema: {
            fields: [
              { name: 'why', label: 'Why', type: 'long-text', required: true },
              { name: 'until', label: 'Until', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
