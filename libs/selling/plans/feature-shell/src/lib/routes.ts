import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PlansStore } from '@marketplace/selling/plans/data-access';

/** What selling costs. */
export const routes = pagesOf(
  { domain: 'selling/plans', access: 'permission', store: PlansStore },
  [
    {
      page: 'own-list',
      name: 'seller-plans',
      title: 'Seller plans',
      intro: 'What each plan gives you.',
      columns: [
        { name: 'plan', label: 'Plan', type: 'text' },
        { name: 'listings', label: 'Listings', type: 'number' },
        { name: 'feePerSale', label: 'Fee per sale', type: 'text' },
        { name: 'perMonth', label: 'Per month', type: 'number' },
      ],
    },
    {
      page: 'settings',
      name: 'change-plan',
      title: 'Change plan',
      intro: 'You can go back at any time.',
      submit: 'Change my plan',
      done: 'Changed. It starts with the next month.',
      steps: [
        {
          name: 'Plan',
          schema: {
            fields: [
              {
                name: 'plan',
                label: 'Plan',
                type: 'choice',
                required: true,
                options: toOptions(['Starter', 'Regular', 'Large']),
              },
              {
                name: 'pay',
                label: 'Pay',
                type: 'choice',
                options: toOptions(['Every month', 'Once a year']),
              },
              {
                name: 'iAgreeNew',
                label: 'I agree to the new fees',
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
