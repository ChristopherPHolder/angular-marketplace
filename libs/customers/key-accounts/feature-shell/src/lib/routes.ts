import { pagesOf } from '@marketplace/core/kinds/feature';
import { KeyAccountsStore } from '@marketplace/customers/key-accounts/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** Your biggest customers. */
export const routes = pagesOf(
  {
    domain: 'customers/key-accounts',
    access: 'permission',
    store: KeyAccountsStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'key-accounts',
      title: 'Key accounts',
      intro: 'Companies that matter most, and who looks after each.',
    },
    {
      page: 'detail',
      name: 'key-account',
      title: 'Key account',
    },
    {
      page: 'ask',
      name: 'account-plan',
      title: 'Account plan',
      intro: 'One goal that is written down beats five in your head.',
      submit: 'Save the plan',
      done: 'Saved. The team can read it.',
      about: 'order',
      steps: [
        {
          name: 'Account',
          schema: {
            fields: [
              {
                name: 'company',
                label: 'Company',
                type: 'text',
                required: true,
              },
              { name: 'nextReview', label: 'Next review', type: 'date' },
            ],
          },
        },
        {
          name: 'Plan',
          schema: {
            fields: [
              {
                name: 'goalYear',
                label: 'Goal for the year',
                type: 'long-text',
                required: true,
              },
              { name: 'biggestRisk', label: 'Biggest risk', type: 'long-text' },
              {
                name: 'expectedSales',
                label: 'Expected sales',
                type: 'number',
                min: 0,
                max: 100000000,
              },
            ],
          },
        },
      ],
    },
  ],
);
