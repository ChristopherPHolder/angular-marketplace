import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FeesStore } from '@marketplace/earnings/fees/data-access';

/** What selling here costs. */
export const routes = pagesOf(
  { domain: 'earnings/fees', access: 'permission', store: FeesStore },
  [
    {
      page: 'own-list',
      name: 'fees',
      title: 'Fees',
      intro: 'What we take, and for what.',
      columns: [
        { name: 'what', label: 'What', type: 'text' },
        { name: 'when', label: 'When', type: 'text' },
        { name: 'share', label: 'Share', type: 'text' },
        { name: 'least', label: 'At least', type: 'number' },
      ],
    },
    {
      page: 'ask',
      name: 'fee-calculator',
      title: 'Fee calculator',
      intro: 'Try a price, and see what is left.',
      submit: 'Work it out',
      done: 'This is what you keep.',
      steps: [
        {
          name: 'Sale',
          schema: {
            fields: [
              {
                name: 'price',
                label: 'Price',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'category',
                label: 'Category',
                type: 'choice',
                options: toOptions([
                  'Vehicles',
                  'Homes',
                  'Fashion',
                  'Everything else',
                ]),
              },
              {
                name: 'plan',
                label: 'Plan',
                type: 'choice',
                options: toOptions(['Starter', 'Regular', 'Large']),
              },
            ],
          },
        },
        {
          name: 'Extras',
          schema: {
            fields: [
              { name: 'boosted', label: 'Boosted', type: 'yes-no' },
              {
                name: 'paidInstallments',
                label: 'Paid in installments',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
